import { Component, inject, signal } from '@angular/core';
import { Location } from '@angular/common';
import { SearchInput } from '../../components/search-input/search-input';
import { CountryList } from '../../components/country-list/country-list';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';


@Component({
  selector: 'app-by-capital-page',
  standalone: true,
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPageComponent {

  private readonly countryService = inject(CountryService);
  private readonly location = inject(Location);
  query = signal('');

  isLoading = signal(false);
  isError = signal<string | null>(null);
  countries = signal<Country[]>([]);

  onSearch(query: string) {
    // remember last query so we know when the user searched for something
    this.query.set(query);
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCapital(query).subscribe({
      next: (countries) => {
        this.countries.set(countries ?? []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('searchByCapital failed', err);
        this.isError.set('No se pudieron cargar los países');
        this.countries.set([]);
        this.isLoading.set(false);
      },
    });
  }

  goBack() {
    // navigate back in browser history (previous screen)
    this.location.back();
  }
}
