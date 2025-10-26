import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { ProductsComponent } from './pages/products/products.component';
import { PortalComponent } from './pages/portal/portal.component';
import { BlogComponent } from './pages/blog/blog.component';
import { ContactComponent } from './pages/contact/contact.component';
import { BlogPostDetailComponent } from './pages/blog-post-detail/blog-post-detail.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';

import { RegistrationComponent } from './pages/registration/registration.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, data: { title: 'Home', description: 'Welcome to Nexus World. Your trusted partner in worldwide logistics and supply chain solutions.' } },
  { path: 'about', component: AboutComponent, data: { title: 'About Us', description: 'Learn more about Nexus World history, mission, and values.' } },
  { path: 'services', component: ServicesComponent, data: { title: 'Our Services', description: 'Explore our comprehensive import, export, customs, and freight forwarding services.' } },
  { path: 'products', component: ProductsComponent, data: { title: 'Our Products', description: 'Discover our wide range of products for global trade.' } },
  { path: 'portal', component: PortalComponent, canActivate: [authGuard], data: { title: 'Client Portal', description: 'Access your client portal for quotation requests, shipment tracking, and payments.' } },
  { path: 'login', component: LoginComponent, data: { title: 'Login', description: 'Log in to your Nexus World account.' } },
  { path: 'register', component: RegistrationComponent, data: { title: 'Register', description: 'Create a new account with Nexus World.' } },
  { path: 'blog', component: BlogComponent, data: { title: 'Blog', description: 'Stay updated with the latest industry news and insights from Nexus World.' } },
   { path: 'blog/:slug', component: BlogPostDetailComponent, data: { title: 'Blog Post', description: 'Read detailed blog posts on global trade and logistics.' } },
  { path: 'contact', component: ContactComponent, data: { title: 'Contact Us', description: 'Get in touch with Nexus World for inquiries and support.' } },
  { 
    path: 'admin',
    loadChildren: () => import('./pages/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  { path: '**', redirectTo: '/home' }
]