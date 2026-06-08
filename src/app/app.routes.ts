import { Routes } from '@angular/router';

import { Alunos } from './pages/alunos/alunos';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'v1/alunos',
    pathMatch: 'full'
  },

  {
    path: 'v1/alunos',
    component: Alunos
  }

];
