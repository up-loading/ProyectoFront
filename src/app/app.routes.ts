import { Routes } from '@angular/router';
import { LoginComponent } from './componentes/login/login.component';
import { ContenidoPrincipalComponent } from './componentes/contenido-principal/contenido-principal.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'contenido-principal', component: ContenidoPrincipalComponent },
];
