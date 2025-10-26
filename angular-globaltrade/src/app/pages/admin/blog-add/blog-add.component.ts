import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BlogService } from '../../../services/blog.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-add',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './blog-add.component.html',
  styleUrls: ['./blog-add.component.css']
})
export class BlogAddComponent {
  blogForm: FormGroup;
  blogService = inject(BlogService);
  router = inject(Router);
  fb = inject(FormBuilder);

  constructor() {
    this.blogForm = this.fb.group({
      title: ['', [Validators.required]],
      slug: ['', [Validators.required]],
      excerpt: [''],
      content: ['', [Validators.required]],
      category: [''],
      author: [''],
      author_avatar: [''],
      image_url: [''],
      published_date: [new Date().toISOString().split('T')[0]]
    });
  }

  onSubmit(): void {
    if (this.blogForm.valid) {
      this.blogService.createBlogPost(this.blogForm.value).subscribe(() => {
        this.router.navigate(['/admin/blog']);
      });
    }
  }
}