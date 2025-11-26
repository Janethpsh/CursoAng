// app.config.ts
import { provideRouter, withComponentInputBinding } from '@angular/router'; // <--- Importar esto
import { routes } from './app.routes';
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()), // <--- Agregar esta función aquí
    provideHttpClient()
  ]
};
