import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importamos el componente que acabamos de crear
import { TopMenuComponent } from '../../components/top-menu/top-menu';

@Component({
  selector: 'app-country-layout',
  standalone: true,
  imports: [RouterOutlet, TopMenuComponent],
  templateUrl: './CountryLayout.html',
})
export class CountryLayoutComponent {}
