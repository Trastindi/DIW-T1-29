import { Routes } from '@angular/router';
import { Index } from './pages/index/index';
import { Catalogue } from './pages/catalogue/catalogue';
import { Register } from './pages/register/register';
import { Detalles } from './pages/detalles/detalles';
import { Styles } from './pages/styles/styles';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Index, title: 'Inicio · I Rally Classic Motor' },
  { path: 'catalogue', component: Catalogue, title: 'Catálogo de vehículos · I Rally Classic Motor' },
  { path: 'catalogue/:id', component: Detalles, title: 'Ficha técnica · I Rally Classic Motor' },
  { path: 'register', component: Register, title: 'Inscripción · I Rally Classic Motor' },
  { path: 'schedule', loadComponent: () => import('./pages/schedule/schedule').then((m) => m.Schedule), title: 'Itinerario y programa · I Rally Classic Motor' },
  { path: 'guia-estilo', component: Styles, title: 'Guía de estilo · I Rally Classic Motor' },
  { path: '**', redirectTo: 'home' },
];
