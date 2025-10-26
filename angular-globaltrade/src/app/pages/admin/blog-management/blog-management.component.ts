import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogService, BlogPost } from '../../../services/blog.service';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog-management',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-management.component.html',
  styleUrls: ['./blog-management.component.css']
})
export class BlogManagementComponent implements OnInit {
  blogService = inject(BlogService);
  blogPosts$: Observable<BlogPost[]> | undefined;

  ngOnInit(): void {
    this.blogPosts$ = this.blogService.getBlogPosts();
  }

  deleteBlogPost(id: number): void {
    if (confirm('Are you sure you want to delete this blog post?')) {
      this.blogService.deleteBlogPost(id).subscribe(() => {
        this.blogPosts$ = this.blogService.getBlogPosts();
      });
    }
  }
}