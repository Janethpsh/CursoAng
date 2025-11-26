import { Routes } from '@angular/router';
import { HomePageComponent } from './shared/pages/home-page/home-page';

export const routes: Routes = [

  {
    path: '',
    component: HomePageComponent,
    title: 'CountryApp | Inicio'
  },

  {
    path: 'countries',
    loadChildren: () => import('./country/country.routes').then(m => m.routes)
  },

  {
    path: '**',
    redirectTo: ''
  }
];
