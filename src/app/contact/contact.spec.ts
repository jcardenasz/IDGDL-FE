import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';

describe('Contact', () => {
  function render() {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const fill = (name: string, value: string) => ((el.querySelector(`[name="${name}"]`) as HTMLInputElement).value = value);
    const submit = () => {
      el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
      fixture.detectChanges();
    };
    return { el, fill, submit, component: fixture.componentInstance };
  }

  it('abre WhatsApp con los datos cuando están los obligatorios', () => {
    const open = spyOn(window, 'open');
    const { fill, submit, component } = render();
    fill('nombre', 'Ana');
    fill('celular', '3001234567');
    fill('necesidad', '20 cascos');
    submit();
    expect(component.missing()).toEqual([]);
    const url = decodeURIComponent(open.calls.mostRecent().args[0] as string);
    expect(url).toContain('Nombre: Ana');
    expect(url).toContain('Celular: 3001234567');
    expect(url).toContain('Necesito: 20 cascos');
  });

  it('no abre WhatsApp y marca lo que falta', () => {
    const open = spyOn(window, 'open');
    const { el, submit, component } = render();
    submit();
    expect(open).not.toHaveBeenCalled();
    expect(component.missing()).toEqual(['nombre', 'celular', 'necesidad']);
    expect(el.querySelector('[role="alert"]')).not.toBeNull();
  });
});
