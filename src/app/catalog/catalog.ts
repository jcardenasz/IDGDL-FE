import { Component, signal } from '@angular/core';
import { TABS } from './tabs';

@Component({ selector: 'app-catalog', templateUrl: './catalog.html' })
export class Catalog {
  readonly tabs = TABS;
  readonly tab = signal(TABS[0].key);
}
