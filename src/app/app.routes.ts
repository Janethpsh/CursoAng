import { Routes } from '@angular/router';
import { HomePageComponent } from './shared/pages/home-page/home-page';
import { CountryLayoutComponent } from './country/layouts/CountryLayout/CountryLayout';
import { ByCapitalPageComponent } from './country/pages/by-capital-page/by-capital-page';


export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    pathMatch: 'full'
  },

  {
    path: '',
    component: CountryLayoutComponent,
    children: [
      {
        path: 'by-capital',
        component: ByCapitalPageComponent,
      },
    ]
  },

  {
    path: '**',
    redirectTo: '',
  },
];
