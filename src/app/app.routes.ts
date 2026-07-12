import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Dashboard } from './features/dashboard/dashboard';
import { EmployeeList } from './features/employees/pages/employee-list/employee-list';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'employees',
        component: EmployeeList
      },
      {
        path: '**',
        redirectTo: 'dashboard'
      }
    ]
  }
];