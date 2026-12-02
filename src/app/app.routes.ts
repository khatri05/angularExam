import { Routes } from '@angular/router';
import { authGuard } from './guard/auth.guard';

export const routes: Routes = [
    {path: 'question2', loadComponent: () => import('./pages/quetion2/quetion2.component').then(m=> m.Quetion2Component)},
    {path: 'question4', loadComponent: () => import('./pages/quetion4/quetion4.component').then(m=> m.Quetion4Component)},
    {path: 'question5', loadComponent: () => import('./pages/question5/question5.component').then(m=> m.Question5Component)},
    {path: 'question6', loadComponent: () => import('./pages/question6/question6.component').then(m=> m.Question6Component)},
    {path: 'question7', loadComponent: () => import('./pages/question7/question7.component').then(m=> m.Question7Component)},
    {path: 'question8', loadComponent: () => import('./pages/question8/question8.component').then(m=> m.Question8Component)},
    {path: 'question9', loadComponent: () => import('./pages/question9/question9.component').then(m=> m.Question9Component)},
    {path: 'question10', loadComponent: () => import('./pages/question10/question10.component').then(m=> m.Question10Component)},
    {path: 'question11', loadComponent: () => import('./pages/question11/question11.component').then(m=> m.Question11Component)},
    {path: 'question12', loadComponent: () => import('./pages/question12/question12.component').then(m=> m.Question12Component)},
    {path: 'question13', loadComponent: () => import('./pages/question13/question13.component').then(m=> m.Question13Component)},
    {path: 'question14', loadComponent: () => import('./pages/question14/question14.component').then(m=> m.Question14Component)},
    {path: 'question15', loadComponent: () => import('./pages/question15/question15.component').then(m=> m.Question15Component)},
    {path: 'question19', loadComponent: () => import('./pages/question19/question19.component').then(m=> m.Question19Component)},
    {path: 'student/:id', loadComponent: () => import('./pages/studentdetail/studentdetail.component').then(m=> m.StudentdetailComponent)},
    {path: 'login', loadComponent: () => import('./pages/login/login.component').then(m=> m.LoginComponent)},
    {path: 'admin', loadComponent: () => import('./pages/admin/admin.component').then(m=> m.AdminComponent), canActivate: [authGuard]},
];
