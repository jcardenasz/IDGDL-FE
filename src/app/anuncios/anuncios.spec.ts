import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ANUNCIOS } from './mensajes';
import { Anuncios } from './anuncios';

describe('Anuncios', () => {
  const create = () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Anuncios);
    fixture.componentInstance.running.set(true);
    fixture.detectChanges();
    return fixture;
  };
  const text = (el: HTMLElement) => el.querySelector('.msg')!.textContent!;
  const endBar = (fixture: ReturnType<typeof create>) => {
    fixture.nativeElement.querySelector('.barra').dispatchEvent(new Event('animationend'));
    fixture.detectChanges();
  };

  it('moves to the next message when the bar ends and wraps around', () => {
    const fixture = create();
    const el: HTMLElement = fixture.nativeElement;
    expect(text(el)).toContain(ANUNCIOS[0].text);
    endBar(fixture);
    expect(text(el)).toContain(ANUNCIOS[1].text);
    for (let i = 1; i < ANUNCIOS.length; i++) endBar(fixture);
    expect(text(el)).toContain(ANUNCIOS[0].text);
  });

  it('starts a new bar for each message so its animation runs again', () => {
    const fixture = create();
    const first = fixture.nativeElement.querySelector('.barra');
    endBar(fixture);
    expect(fixture.nativeElement.querySelector('.barra')).not.toBe(first);
  });

  it('lasts 8 seconds per message and pauses the bar on hover', () => {
    const fixture = create();
    const el: HTMLElement = fixture.nativeElement;
    expect(getComputedStyle(el.querySelector('.barra')!).animationDuration).toBe('8s');
    el.querySelector('.franja')!.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    expect(getComputedStyle(el.querySelector('.barra')!).animationPlayState).toBe('paused');
  });

  it('shows the icon of a message that has one', () => {
    const el: HTMLElement = create().nativeElement;
    expect(el.querySelector('.msg svg')).toBeTruthy();
  });

  it('has no bar, so it stays still, until it runs in the browser', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Anuncios);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.barra')).toBeNull();
  });
});
