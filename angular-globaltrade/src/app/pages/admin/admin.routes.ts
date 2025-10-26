import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { adminAuthGuard } from '../../guards/admin-auth.guard';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';

import { UserManagementComponent } from './user-management/user-management.component';

import { UserAddComponent } from './user-add/user-add.component';

import { ProductManagementComponent } from './product-management/product-management.component';

import { ProductAddComponent } from './product-add/product-add.component';

import { UserEditComponent } from './user-edit/user-edit.component';

import { ProductEditComponent } from './product-edit/product-edit.component';

import { ShipmentManagementComponent } from './shipment-management/shipment-management.component';

import { AnalyticsComponent } from './analytics/analytics.component';

import { BlogManagementComponent } from './blog-management/blog-management.component';

import { BlogAddComponent } from './blog-add/blog-add.component';

import { BlogEditComponent } from './blog-edit/blog-edit.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'login',
    component: AdminLoginComponent
  },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [adminAuthGuard],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'users', component: UserManagementComponent },
      { path: 'users/add', component: UserAddComponent },
      { path: 'users/edit/:id', component: UserEditComponent },
      { path: 'products', component: ProductManagementComponent },
      { path: 'products/add', component: ProductAddComponent },
      { path: 'products/edit/:id', component: ProductEditComponent },
      { path: 'shipments', component: ShipmentManagementComponent },
      { path: 'shipments/add', loadComponent: () => import('./shipment-add/shipment-add.component').then(m => m.ShipmentAddComponent) },
      { path: 'quotations', loadComponent: () => import('./quotation-management/quotation-management.component').then(m => m.QuotationManagementComponent) },
      { path: 'analytics', component: AnalyticsComponent },
      { path: 'blog', component: BlogManagementComponent },
      { path: 'blog/add', component: BlogAddComponent },
      { path: 'blog/edit/:id', component: BlogEditComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
