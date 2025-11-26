import { Routes } from '@angular/router';
import { HomePageComponent } from '../shared/pages/home-page/home-page';
import { ByCapitalPageComponent } from './pages/by-capital-page/by-capital-page';

export const routes: Routes = [
  // Ruta principal (Home)
  {
    path: '',
    component: HomePageComponent,
  },
  // Ruta del país (By Capital)
  {
    path: 'by-capital',
    component: ByCapitalPageComponent,
  },
  // Comodín (si ponen cualquier otra cosa, van al Home)
  {
    path: '**',
    redirectTo: '',
  },
];
