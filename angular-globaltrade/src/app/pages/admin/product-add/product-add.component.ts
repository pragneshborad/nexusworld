import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css']
})
export class ProductAddComponent {
  productForm: FormGroup;
  productService = inject(ProductService);
  router = inject(Router);
  fb = inject(FormBuilder);

  submitting = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor() {
    this.productForm = this.fb.group({
      title: ['', [Validators.required]],
      category: ['', [Validators.required]],
      region: ['', [Validators.required]],
      hsCode: ['', [Validators.required]],
      image: ['']
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.submitting.set(true);
      this.error.set(null);

      this.productService.createProduct(this.productForm.value).subscribe({
        next: () => {
          this.submitting.set(false);
          this.router.navigate(['/admin/products']);
        },
        error: (err) => {
          this.error.set('Failed to create product');
          this.submitting.set(false);
          console.error('Error creating product:', err);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/admin/products']);
  }
}