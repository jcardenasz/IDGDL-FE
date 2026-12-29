export type Tema = 'claro' | 'oscuro';

// Elegir el tema del sistema borra la elección, para que el sitio vuelva a seguirlo (decisión 0004).
export function toggleTheme(current: Tema, systemDark: boolean): { theme: Tema; stored: Tema | null } {
  const theme: Tema = current === 'oscuro' ? 'claro' : 'oscuro';
  return { theme, stored: (theme === 'oscuro') === systemDark ? null : theme };
}
