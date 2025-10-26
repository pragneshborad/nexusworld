import { Component, signal, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ChatbotComponent } from './components/chatbot/chatbot/chatbot.component';
import { ICONS } from './shared/icons';
import { BlogPostDetailComponent } from './pages/blog-post-detail/blog-post-detail.component';

import { TranslateService } from '@ngx-translate/core';
import { Title, Meta } from '@angular/platform-browser';
import { filter, map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ChatbotComponent,
    BlogPostDetailComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  ICONS = ICONS;
  isChatbotOpen = signal(false);
  isAdminRoute = false;

  private translate = inject(TranslateService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  constructor() {
    this.translate.setDefaultLang('en');
    this.translate.use('en');
  }

  ngOnInit(): void {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.isAdminRoute = event.urlAfterRedirects.startsWith('/admin');

        let child = this.activatedRoute.firstChild;
        while (child?.firstChild) {
          child = child.firstChild;
        }
        const data = child?.snapshot.data;
        if (data) {
          this.titleService.setTitle(data['title'] || 'Nexus World');
          this.metaService.updateTag({
            name: 'description',
            content: data['description'] || 'Your trusted partner in worldwide logistics and supply chain solutions.',
          });
        }
      });
  }

  toggleChatbot() {
    this.isChatbotOpen.update((isOpen) => !isOpen);
  }

  // Listens for component activation in the router outlet
  onActivate(componentInstance: any) {
    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Check if the activated component has the 'openChat' event emitter
    if (componentInstance.openChat) {
      // Subscribe to the event and open the chatbot when it fires
      componentInstance.openChat.subscribe(() => {
        this.isChatbotOpen.set(true);
      });
    }
  }
}