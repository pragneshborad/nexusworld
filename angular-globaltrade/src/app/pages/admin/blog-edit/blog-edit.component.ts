import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService, BlogPost } from '../../../services/blog.service';
import { CommonModule } from '@angular/common';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-blog-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './blog-edit.component.html',
  styleUrls: ['./blog-edit.component.css']
})
export class BlogEditComponent implements OnInit {
  blogForm: FormGroup;
  blogService = inject(BlogService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);
  postId: number | undefined;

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
      published_date: ['']
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        this.postId = Number(params.get('id'));
        return this.blogService.getBlogPost(this.postId.toString());
      })
    ).subscribe(post => {
      if (post) {
        this.blogForm.patchValue(post);
      }
    });
  }

  onSubmit(): void {
    if (this.blogForm.valid && this.postId) {
      this.blogService.updateBlogPost(this.postId, this.blogForm.value).subscribe(() => {
        this.router.navigate(['/admin/blog']);
      });
    }
  }
}