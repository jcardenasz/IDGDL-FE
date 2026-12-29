import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Brands } from '../brands/brands';
import { Sedes } from '../sedes/sedes';
import { ZoneIcon } from '../ui/zone-icon';
import { ZONES } from '../ui/zones';

@Component({ selector: 'app-home', imports: [RouterLink, Brands, Sedes, ZoneIcon], templateUrl: './home.html' })
export class Home {
  readonly zones = ZONES;
}
