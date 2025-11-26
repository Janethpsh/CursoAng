import { Component, inject, signal } from '@angular/core';
import { CountryList } from '../../components/country-list/country-list';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';

// 1. Definimos los tipos de regiones permitidas
type Region = 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania';

@Component({
  selector: 'app-by-region-page',
  standalone: true,
  imports: [CountryList],
  templateUrl: './by-region-page.html',
})
export class ByRegionPageComponent {

  private countryService = inject(CountryService);

  // 2. Lista para los botones HTML
  public regions: Region[] = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  // 3. SEÑALES (Aquí es donde definimos isError)
  public countries = signal<Country[]>([]);
  public isLoading = signal(false);
  public isError = signal<string | null>(null); // <--- ESTO ES LO QUE TE FALTA
  public selectedRegion = signal<Region | null>(null);


  searchByRegion(region: Region) {

    // Si ya estamos en esa región, no hacemos nada
    if (this.selectedRegion() === region && this.countries().length > 0) return;

    this.selectedRegion.set(region);
    this.isLoading.set(true);
    this.isError.set(null); // Reseteamos el error al buscar

    this.countryService.searchByRegion(region)
      .subscribe({
        next: (countries) => {
          this.countries.set(countries);
          this.isLoading.set(false);
        },
        error: (err) => {
          this.countries.set([]);
          this.isLoading.set(false);
          // Guardamos el mensaje de error
          this.isError.set(`No se pudo cargar la región ${region}`);
        }
      });
  }
}
