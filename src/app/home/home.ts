import { Component } from '@angular/core';
import { Catalog } from '../catalog/catalog';
import { Contact } from '../contact/contact';
import { Dotation } from '../dotation/dotation';
import { Header } from '../header/header';
import { WaIcon } from '../ui/wa-icon';
import { ZoneIcon } from '../ui/zone-icon';
import { ZONES } from '../ui/zones';
import { waLink } from '../whatsapp';

@Component({
  selector: 'app-home',
  imports: [Header, Catalog, Dotation, Contact, WaIcon, ZoneIcon],
  templateUrl: './home.html',
})
export class Home {
  readonly zones = ZONES;
  readonly waHola = waLink('Hola, Induguantes del Llano. Quiero cotizar.');
}
