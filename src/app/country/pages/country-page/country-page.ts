import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';
// ✅ CORREGIDO: Nombre de clase y extensión de archivo correctos
import { CountryInformationComponent } from './country-information/country-information';

@Component({
  selector: 'app-country-page',
  standalone: true,
  imports: [CountryInformationComponent], // Nombre de clase correcto
  templateUrl: './country-page.html',
})
export class CountryPageComponent implements OnInit {

  private countryService = inject(CountryService);
  private activatedRoute = inject(ActivatedRoute);

  country = signal<Country | null>(null);
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);

  ngOnInit() {
    const id = this.activatedRoute.snapshot.params['id'];

    if (!id) {
        this.isLoading.set(false);
        this.errorMessage.set('ID de país no proporcionado');
        return;
    }

    this.countryService.searchCountryByAlphaCode(id)
      .subscribe(country => {

        if (!country) {
          this.errorMessage.set('País no encontrado');
          this.isLoading.set(false);
          return;
        }

        this.country.set(country);
        this.isLoading.set(false);
      });
  }
}
