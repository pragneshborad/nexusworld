import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ICONS } from '../../shared/icons';

@Component({ 
  selector: 'app-blog-post-detail', 
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './blog-post-detail.component.html'
})
export class BlogPostDetailComponent implements OnInit {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ICONS = ICONS;
  post = signal<any | null>(null);
  fetchError = signal<string | null>(null);

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) this.fetchPost(slug);
  }

  fetchPost(slug: string) {
    this.http.get<any>(`http://localhost:3001/api/blog/${slug}`).subscribe({
      next: (post) => {
        post.content = this.convertMarkdownToHtml(post.content);
        this.post.set(post);
      },
      error: (err) => {
        console.error(err);
        this.fetchError.set('The requested blog post could not be found.');
      }
    });
  }

  goBack() {
    this.router.navigate(['/blog']);
  }

  convertMarkdownToHtml(markdown: string): string {
    if (!markdown) return '';
    let html = markdown;
    html = html.replace(/^##\s+(.*)/gm, '<h2 class="text-3xl font-bold mt-8 mb-4">$1</h2>');
    html = html.replace(/^###\s+(.*)/gm, '<h3 class="text-2xl font-bold mt-6 mb-3">$1</h3>');
    html = html.replace(/^\*\s+(.*)/gm, '<li class="ml-6">$1</li>');
    html = html.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    html = html.split('\n\n').map(p => `<p>${p.trim()}</p>`).join('');
    return html;
  }
}
