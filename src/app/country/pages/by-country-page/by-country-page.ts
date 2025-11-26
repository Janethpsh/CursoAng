import { Component, inject, signal } from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { CountryList } from '../../components/country-list/country-list';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';

@Component({
  selector: 'app-by-country-page',
  standalone: true,
  imports: [SearchInput, CountryList],
  templateUrl: './by-country-page.html',
})
export class ByCountryPageComponent {

  private readonly countryService = inject(CountryService);
  query = signal('');

  isLoading = signal(false);
  isError = signal<string | null>(null);
  countries = signal<Country[]>([]);

  onSearch(query: string) {
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCountry(query).subscribe({
      next: (countries) => {
        this.countries.set(countries ?? []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('searchByCountry failed', err);
        this.isError.set('No se pudieron cargar los países');
        this.countries.set([]);
        this.isLoading.set(false);
      },
    });
  }
}
