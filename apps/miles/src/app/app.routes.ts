import { Routes } from '@angular/router';
import { partialMatchFirstSegment } from '@flight-demo/shared/federation';
import { Detail } from './views/detail';
import { Overview } from './views/overview';

export const routes: Routes = [
  {
    matcher: partialMatchFirstSegment('miles'),
    children: [
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full'
      },
      {
        path: 'overview',
        component: Overview
      },
      {
        path: 'detail/:id',
        component: Detail
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
