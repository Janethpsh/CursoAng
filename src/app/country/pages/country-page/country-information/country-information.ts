import { Component, computed, input } from '@angular/core';
// ✅ CORREGIDO: Ajustada la ruta relativa de la interfaz
import { Country } from '../../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'country-information-page',
  standalone: true,
  imports: [DecimalPipe, RouterLink], // RouterLink se mantiene para usarlo en el HTML
  templateUrl: './country-information.html',
})
export class CountryInformationComponent {

  country = input.required<Country>();

  // ✅ Señal Calculada para usar en el HTML
  currentYear = computed(() => {
    return new Date().getFullYear();
  });
}
