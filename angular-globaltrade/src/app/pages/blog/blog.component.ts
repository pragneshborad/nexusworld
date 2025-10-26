import { Component, ChangeDetectionStrategy, signal, Output, EventEmitter, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ICONS } from '../../shared/icons';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({ 
  selector: 'app-blog', 
  standalone: true, 
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.component.html'
})
export class BlogComponent implements OnInit {
  private http = inject(HttpClient);
  private router = inject(Router);

  ICONS = ICONS;
  isLoading = signal(true);
  fetchError = signal<string | null>(null);
  activeFilter = signal('All');
  private allPosts = signal<any[]>([]);

  ngOnInit() {
    this.fetchPosts();
  }

  fetchPosts() {
    this.isLoading.set(true);
    this.fetchError.set(null);
    this.http.get<any[]>('http://localhost:3001/api/blog').subscribe({
      next: (posts) => {
        this.allPosts.set(posts);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Failed to fetch blog posts', err);
        this.fetchError.set('Could not connect to the server.');
        this.isLoading.set(false);
      }
    });
  }

  categories = computed(() => [...new Set(this.allPosts().map(p => p.category))]);

  filteredPosts = computed(() => {
    if (this.activeFilter() === 'All') return this.allPosts();
    return this.allPosts().filter(post => post.category === this.activeFilter());
  });

  setFilter(category: string) {
    this.activeFilter.set(category);
  }

  // Navigate to detail page
  viewPost(slug: string) {
    this.router.navigate(['/blog', slug]);
  }
}
