import { TestBed } from '@angular/core/testing';
import { BRANDS, Brands } from './brands';

describe('Brands', () => {
  const render = () => {
    const fixture = TestBed.createComponent(Brands);
    fixture.detectChanges();
    return fixture;
  };

  it('lists every brand once for screen readers and hides the loop copy', () => {
    const el: HTMLElement = render().nativeElement;
    const [first, copy] = Array.from(el.querySelectorAll('ul'));
    expect(Array.from(first.querySelectorAll('img')).map((i) => i.alt)).toEqual(BRANDS.map((b) => b.name));
    expect(copy.getAttribute('aria-hidden')).toBe('true');
    expect(copy.querySelectorAll('img').length).toBe(BRANDS.length);
  });
});
