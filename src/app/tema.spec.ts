import { toggleTheme } from './tema';

describe('toggleTheme', () => {
  it('stores the theme when it differs from the system', () => {
    expect(toggleTheme('claro', false)).toEqual({ theme: 'oscuro', stored: 'oscuro' });
    expect(toggleTheme('oscuro', true)).toEqual({ theme: 'claro', stored: 'claro' });
  });

  it('clears the choice when it matches the system', () => {
    expect(toggleTheme('oscuro', false)).toEqual({ theme: 'claro', stored: null });
    expect(toggleTheme('claro', true)).toEqual({ theme: 'oscuro', stored: null });
  });
});
