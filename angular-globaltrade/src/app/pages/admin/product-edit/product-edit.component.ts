import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, Product } from '../../../services/product.service';
import { CommonModule } from '@angular/common';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {
  productForm: FormGroup;
  productService = inject(ProductService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);

  productId = signal<number | undefined>(undefined);
  loading = signal<boolean>(true);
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

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        this.productId.set(id);
        return this.productService.getProduct(id);
      })
    ).subscribe({
      next: (product) => {
        if (product) {
          this.productForm.patchValue(product);
          this.loading.set(false);
        }
      },
      error: (err) => {
        this.error.set('Failed to load product');
        this.loading.set(false);
        console.error('Error loading product:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.valid && this.productId()) {
      this.submitting.set(true);
      this.error.set(null);

      this.productService.updateProduct(this.productId()!, this.productForm.value).subscribe({
        next: () => {
          this.submitting.set(false);
          this.router.navigate(['/admin/products']);
        },
        error: (err) => {
          this.error.set('Failed to update product');
          this.submitting.set(false);
          console.error('Error updating product:', err);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/admin/products']);
  }
}