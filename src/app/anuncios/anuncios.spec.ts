import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ANUNCIOS } from './mensajes';
import { Anuncios } from './anuncios';

describe('Anuncios', () => {
  const create = () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Anuncios);
    fixture.detectChanges();
    return fixture;
  };
  const text = (el: HTMLElement) => el.querySelector('.msg')!.textContent!;

  it('rotates every 5 seconds and wraps around', fakeAsync(() => {
    const fixture = create();
    const el: HTMLElement = fixture.nativeElement;
    fixture.componentInstance.start();
    expect(text(el)).toContain(ANUNCIOS[0].text);
    tick(5000);
    fixture.detectChanges();
    expect(text(el)).toContain(ANUNCIOS[1].text);
    tick(5000 * (ANUNCIOS.length - 1));
    fixture.detectChanges();
    expect(text(el)).toContain(ANUNCIOS[0].text);
    fixture.componentInstance.stop();
  }));

  it('stays on the same message while paused', fakeAsync(() => {
    const fixture = create();
    const el: HTMLElement = fixture.nativeElement;
    fixture.componentInstance.start();
    fixture.componentInstance.paused.set(true);
    tick(15000);
    fixture.detectChanges();
    expect(text(el)).toContain(ANUNCIOS[0].text);
    fixture.componentInstance.stop();
  }));
});
