#!/usr/bin/env bash
# Revisa la documentación antes de cada commit de documentos (AGENTS.md, «Reglas para documentar»):
# topes de tamaño, números de decisión únicos y rutas que existen. Sale con 1 si algo falla.
# Uso, desde cualquier carpeta del repositorio (Git Bash en Windows, bash en Linux): scripts/check-docs.sh
set -u
cd "$(git rev-parse --show-toplevel)" || exit 1
fail=0
falla() { echo "FALLA: $*"; fail=1; }

tope() {  # tope <archivo> <líneas máximas>
  [ -f "$1" ] || { falla "$1 no existe"; return; }
  local n; n=$(wc -l < "$1")
  if [ "$n" -gt "$2" ]; then falla "$1 tiene $n líneas (tope $2)"; else echo "ok: $1 ($n/$2)"; fi
}
tope HANDOFF.md 60
tope docs/plan-de-trabajo.md 400

# La última entrada del historial, desde su «## AAAA-MM-DD» hasta el final: hasta 10 viñetas y 25 líneas.
if [ -f docs/historial.md ]; then
  read -r v n < <(awk '/^## 20[0-9][0-9]-[0-9][0-9]-[0-9][0-9]/{v=0; n=0} {n++} /^- /{v++} END{print v+0, n+0}' docs/historial.md)
  if [ "$v" -gt 10 ] || [ "$n" -gt 25 ]; then falla "la última entrada de docs/historial.md tiene $v viñetas y $n líneas (topes 10 y 25)"
  else echo "ok: última entrada del historial ($v viñetas, $n líneas)"; fi
else falla "docs/historial.md no existe"; fi

# Decisiones: un archivo por decisión, «NNNN-titulo.md», hasta 25 líneas. Dos ramas en paralelo pueden
# tomar el mismo número; este chequeo lo detecta antes de fusionar.
for f in docs/decisiones/[0-9]*.md; do
  [ -e "$f" ] || continue
  n=$(wc -l < "$f")
  [ "$n" -gt 25 ] && falla "$f tiene $n líneas (tope 25)"
  [[ $(basename "$f") =~ ^[0-9]{4}-[a-z0-9-]+\.md$ ]] || falla "$f no sigue el formato NNNN-titulo-corto.md"
done
dup=$(ls docs/decisiones 2>/dev/null | grep -oE '^[0-9]{4}' | sort | uniq -d | tr '\n' ' ')
if [ -n "$dup" ]; then falla "números de decisión repetidos: $dup(renumera la de tu rama)"; else echo "ok: decisiones"; fi

# Rutas con «/» citadas en los documentos vigentes (todo .md menos docs/archivo/): deben existir desde
# la raíz o desde la carpeta del documento. Se omiten las que no empiezan por una carpeta del repositorio
# (otros repositorios, rutas de un servidor). Lo borrado se cita como `git show <commit>:<ruta>`.
rotas=$(git ls-files '*.md' ':!docs/archivo' | while IFS= read -r f; do
  d=$(dirname "$f")
  grep -oE '(\]\(|`)[A-Za-z0-9_.-]+(/[A-Za-z0-9_.-]+)+\.(md|html|py|sh|js|ts|tsx|json|toml|yml|yaml|sql|txt|css|conf)' "$f" \
    | sed -E 's/^(\]\(|`)//' | sort -u | while IFS= read -r p; do
      [ -e "$p" ] || [ -e "$d/$p" ] && continue
      top=${p%%/*}
      { [ -d "$top" ] || [ -d "$d/$top" ]; } || continue
      echo "  $f -> $p"
    done
done)
if [ -n "$rotas" ]; then falla "rutas que no existen:"; echo "$rotas"; else echo "ok: rutas de los documentos vigentes"; fi

exit $fail
