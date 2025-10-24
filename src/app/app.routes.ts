// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { CapturaPageComponent } from './features/capturas/components/captura-page.component';

export const routes: Routes = [
  { path: '', component: CapturaPageComponent }, // ruta principal
  // Podés agregar más rutas si agregás otras páginas
];
