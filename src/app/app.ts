import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Anuncios } from './anuncios/anuncios';
import { Header } from './header/header';
import { WaIcon } from './ui/wa-icon';
import { waLink } from './whatsapp';

@Component({ selector: 'app-root', imports: [RouterOutlet, RouterLink, Anuncios, Header, WaIcon], templateUrl: './app.html' })
export class App {
  readonly waHola = waLink('Hola, Induguantes del Llano. Quiero cotizar.');
}
