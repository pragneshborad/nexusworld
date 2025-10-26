import {
  Component,
  signal,
  computed,
  OnInit,
  inject,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ICONS } from '../../shared/icons';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

declare const WOW: any;

@Component({ 
  selector: 'app-products', 
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white">
      <!-- Banner Header -->
      <section class="relative text-white py-32 overflow-hidden group wow animate__animated animate__fadeIn" data-wow-duration="1.5s" data-wow-delay="0.2s">
        <div class="absolute inset-0 bg-cover bg-center bg-image-zoom" style="background-image: url('assets/product.png');"></div>
        <div class="absolute inset-0 bg-black opacity-50"></div>
         <div class="container mx-auto px-6 text-center relative">
          <h1 class="text-4xl md:text-5xl font-extrabold wow animate__animated animate__fadeInDown" data-wow-delay="0.3s" style="text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);">
            Global <span class="text-yellow-300">Product</span> Catalog
          </h1>
          <p class="text-lg mt-4 max-w-3xl mx-auto wow animate__animated animate__fadeInUp" data-wow-delay="0.5s" style="text-shadow: 1px 1px 3px rgba(0,0,0,0.5);">
            Explore our extensive range of products available for international trade. Quality goods sourced from trusted suppliers worldwide.
          </p>
          <div class="flex justify-center gap-8 mt-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.7s">
            <div class="text-center">
              <div class="text-3xl font-bold text-yellow-300">1000+</div>
              <div class="text-sm text-gray-300">Products</div>
            </div>
            <div class="text-center border-l border-r border-gray-500 px-8">
              <div class="text-3xl font-bold text-yellow-300">50+</div>
              <div class="text-sm text-gray-300">Categories</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-yellow-300">100%</div>
              <div class="text-sm text-gray-300">Quality Assured</div>
            </div>
          </div>
        </div>
      </section>
     

      <!-- Main Content -->
      <div class="bg-gradient-to-b from-gray-50 to-white">
        <div class="container mx-auto px-6 py-16">
          <!-- Filter Section -->
          <div class="bg-white p-6 rounded-2xl shadow-lg mb-12 border border-gray-100 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
            <div class="flex items-center gap-3 mb-6">
              
              <h2 class="text-2xl font-bold text-gray-800">Find Your Products</h2>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <!-- Search -->
              <div class="relative">
                <input type="text" placeholder="Search products..."
                  [ngModel]="searchTerm()"
                  (ngModelChange)="searchTerm.set($event)"
                  class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400" [innerHTML]="ICONS.search"></div>
              </div>

              <!-- Region Filter -->
              <div class="relative">
                <select [ngModel]="regionFilter()"
                  (ngModelChange)="regionFilter.set($event)"
                  class="w-full p-3 border-2 border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-300 cursor-pointer">
                  <option value="all">🌍 All Regions</option>
                  <option value="Asia">🌏 Asia</option>
                  <option value="Europe">🌍 Europe</option>
                  <option value="Americas">🌎 Americas</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </div>
              </div>

              <!-- Category Filter -->
              <div class="relative">
                <select [ngModel]="categoryFilter()"
                  (ngModelChange)="categoryFilter.set($event)"
                  class="w-full p-3 border-2 border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-300 cursor-pointer">
                  <option value="all">📦 All Categories</option>
                  <option value="Textiles">🧵 Textiles</option>
                  <option value="Machinery">⚙️ Machinery</option>
                  <option value="Chemicals">🧪 Chemicals</option>
                  <option value="Agriculture">🌾 Agriculture</option>
                </select>
                <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </div>
              </div>

              <!-- HS Code -->
              <input type="text" placeholder="🏷️ HS Code (e.g., 6203.42)"
                [ngModel]="hsCodeFilter()"
                (ngModelChange)="hsCodeFilter.set($event)"
                class="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">
            </div>

            <!-- Active Filters Display -->
            <div class="mt-4 flex flex-wrap gap-2" *ngIf="hasActiveFilters()">
              <span class="text-sm text-gray-600">Active filters:</span>
              <span *ngIf="searchTerm()" class="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                Search: "{{searchTerm()}}"
                <button (click)="searchTerm.set('')" class="hover:text-blue-900">×</button>
              </span>
              <span *ngIf="regionFilter() !== 'all'" class="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                Region: {{regionFilter()}}
                <button (click)="regionFilter.set('all')" class="hover:text-blue-900">×</button>
              </span>
              <span *ngIf="categoryFilter() !== 'all'" class="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                Category: {{categoryFilter()}}
                <button (click)="categoryFilter.set('all')" class="hover:text-blue-900">×</button>
              </span>
              <span *ngIf="hsCodeFilter()" class="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                HS: {{hsCodeFilter()}}
                <button (click)="hsCodeFilter.set('')" class="hover:text-blue-900">×</button>
              </span>
              <button (click)="clearAllFilters()" class="text-sm text-blue-600 hover:text-blue-800 font-semibold underline">
                Clear all
              </button>
            </div>

            <!-- Results Count -->
            <div class="mt-4 pt-4 border-t border-gray-200">
              <p class="text-gray-600">
                <span class="font-bold text-gray-900">{{filteredProducts().length}}</span> 
                {{filteredProducts().length === 1 ? 'product' : 'products'}} found
              </p>
            </div>
          </div>

          <!-- Error Message -->
          <div *ngIf="fetchError()" class="bg-red-50 border border-red-200 rounded-xl p-6 mb-8 wow animate__animated animate__fadeInUp">
            <div class="flex items-start gap-3">
              <svg class="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <div>
                <h3 class="text-lg font-bold text-red-900 mb-1">Connection Error</h3>
                <p class="text-red-700">{{fetchError()}}</p>
              </div>
            </div>
          </div>

          <!-- Product Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
            <div *ngFor="let product of visibleProducts(); let i = index"
                 class="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 wow animate__animated animate__fadeInUp"
                 [attr.data-wow-delay]="0.1 + (i % 8) * 0.05 + 's'">
              
              <!-- Product Image -->
              <div class="relative h-56 overflow-hidden">
                <img [src]="product.image" [alt]="product.title" 
                     class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <!-- Category Badge -->
                <span class="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  {{ product.category }}
                </span>

                <!-- Region Badge -->
                <span class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                  {{ product.region }}
                </span>
              </div>

              <!-- Product Info -->
              <div class="p-6">
                <h3 class="text-lg font-bold text-gray-900 mb-2 h-12 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                  {{ product.title }}
                </h3>
                
                <div class="flex items-center gap-2 mb-3">
                  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                  </svg>
                  <p class="text-gray-500 text-xs font-mono">HS: {{ product.hsCode }}</p>
                </div>

                <button (click)="requestQuote(product.title)" class="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  Request Quote
                </button>
              </div>
            </div>
          </div>

          <!-- No Results -->
          <div *ngIf="visibleProducts().length === 0 && !fetchError()" class="text-center py-20 wow animate__animated animate__fadeInUp">
            <div class="inline-block p-6 bg-gray-100 rounded-full mb-6">
              <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2">No Products Found</h3>
            <p class="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
            <button (click)="clearAllFilters()" class="bg-blue-600 text-white py-3 px-8 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300">
              Clear All Filters
            </button>
          </div>

          <!-- Load More -->
          <div class="text-center mt-12 wow animate__animated animate__fadeInUp" 
               *ngIf="visibleProducts().length < filteredProducts().length && visibleProducts().length > 0">
            <button (click)="loadMore()" 
              class="bg-gray-900 text-white py-4 px-10 rounded-xl font-semibold hover:bg-black transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center gap-3">
              <span>Load More Products</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <p class="text-gray-500 text-sm mt-4">
              Showing {{visibleProducts().length}} of {{filteredProducts().length}} products
            </p>
          </div>
        </div>
      </div>

      <!-- Info Section -->
      <section class="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
        <div class="container mx-auto px-6">
          <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div class="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div class="w-16 h-16 mx-auto mb-4 bg-yellow-300 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="text-xl font-bold mb-2">Quality Verified</h3>
              <p class="text-gray-300">All products meet international quality standards</p>
            </div>

            <div class="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div class="w-16 h-16 mx-auto mb-4 bg-yellow-300 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="text-xl font-bold mb-2">Competitive Pricing</h3>
              <p class="text-gray-300">Best rates for bulk orders and long-term partnerships</p>
            </div>

            <div class="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div class="w-16 h-16 mx-auto mb-4 bg-yellow-300 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 class="text-xl font-bold mb-2">Fast Delivery</h3>
              <p class="text-gray-300">Efficient logistics and on-time shipment guarantee</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class ProductsComponent implements OnInit, AfterViewInit {
  ICONS = ICONS;
  private http = inject(HttpClient);
  private router = inject(Router);

  // Signals
  allProducts = signal<any[]>([]);
  fetchError = signal<string | null>(null);

  // Filters as signals
  searchTerm = signal('');
  regionFilter = signal('all');
  categoryFilter = signal('all');
  hsCodeFilter = signal('');

  // Pagination
  private pageSize = 8;
  private visibleCount = signal(this.pageSize);

  ngOnInit() {
    this.fetchProducts();
  }

  ngAfterViewInit() {
    // Initialize WOW.js for scroll animations
    if (typeof WOW !== 'undefined') {
      const wow = new WOW({
        boxClass: 'wow',
        animateClass: 'animate__animated',
        offset: 0,
        mobile: true,
        live: true,
        scrollContainer: null,
        resetAnimation: true
      });
      wow.init();
    }
  }

  fetchProducts() {
    this.fetchError.set(null);
    this.http.get<any>('http://localhost:3001/api/products').subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.allProducts.set(response.data);
        } else {
          this.allProducts.set([]);
        }
      },
      error: (err) => {
        console.error('Failed to fetch products', err);
        this.fetchError.set('Could not load products. Please ensure the backend server is running on port 3001.');
      }
    });
  }

  // Computed signal: filters products
  filteredProducts = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const hsCode = this.hsCodeFilter().toLowerCase();

    return this.allProducts().filter(p =>
      (this.regionFilter() === 'all' || p.region === this.regionFilter()) &&
      (this.categoryFilter() === 'all' || p.category === this.categoryFilter()) &&
      (p.title.toLowerCase().includes(term)) &&
      (p.hsCode.toLowerCase().includes(hsCode))
    );
  });

  // Computed signal: visible subset for pagination
  visibleProducts = computed(() =>
    this.filteredProducts().slice(0, this.visibleCount())
  );

  loadMore() {
    this.visibleCount.update(count => count + this.pageSize);
  }

  hasActiveFilters() {
    return this.searchTerm() !== '' || 
           this.regionFilter() !== 'all' || 
           this.categoryFilter() !== 'all' || 
           this.hsCodeFilter() !== '';
  }

  clearAllFilters() {
    this.searchTerm.set('');
    this.regionFilter.set('all');
    this.categoryFilter.set('all');
    this.hsCodeFilter.set('');
    this.visibleCount.set(this.pageSize);
  }

  requestQuote(productName: string) {
    this.router.navigate(['/contact'], {
      queryParams: { product: productName }
    });
  }
}
