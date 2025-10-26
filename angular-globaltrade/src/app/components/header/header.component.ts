import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ICONS } from '../../shared/icons';
import { AuthService } from '../../services/auth.service';

import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  isMobileMenuOpen = signal(false);
  isLanguageDropdownOpen = signal(false);
  
  ICONS = ICONS;
  authService = inject(AuthService);
  translate = inject(TranslateService);
  private router = inject(Router);

  currentLang = signal(this.translate.currentLang);

  navLinks = [
    { id: 'home', label: 'Home', route: '/home' },
    { id: 'about', label: 'About Us', route: '/about' },
    { id: 'services', label: 'Services', route: '/services' },
    { id: 'products', label: 'Products', route: '/products' },
    { id: 'blog', label: 'Blog', route: '/blog' },
    { id: 'contact', label: 'Contact', route: '/contact' },
  ];

  toggleMobileMenu() { this.isMobileMenuOpen.update(value => !value); }
  closeMobileMenu() { this.isMobileMenuOpen.set(false); }

  toggleLanguageDropdown() { this.isLanguageDropdownOpen.update(value => !value); }

  switchLanguage(language: string) {
    this.translate.use(language);
    this.currentLang.set(language);
    this.isLanguageDropdownOpen.set(false);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/home']);
    this.closeMobileMenu();
  }
}