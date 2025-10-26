import {
  Component,
  ChangeDetectionStrategy,
  signal,
  Output,
  EventEmitter,
  Input,
  computed,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ICONS } from '../../shared/icons';

declare const WOW: any;

@Component({ 
  selector: 'app-services', 
  standalone: true, 
  imports: [CommonModule],
  template: `
    <div class="bg-white">
       <!-- Page Header -->
       <section class="relative text-white py-32 overflow-hidden group wow animate__animated animate__fadeIn" data-wow-duration="1.5s" data-wow-delay="0.2s">
        <div class="absolute inset-0 bg-cover bg-center bg-image-zoom" style="background-image: url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop');"></div>
        <div class="absolute inset-0 bg-black opacity-50"></div>
        <div class="container mx-auto px-6 text-center relative">
          <h1 class="text-4xl md:text-5xl font-extrabold wow animate__animated animate__fadeInDown" data-wow-delay="0.3s" style="text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);">
            Our <span class="text-yellow-300">Premium</span> Services
          </h1>
          <p class="text-lg mt-4 max-w-3xl mx-auto wow animate__animated animate__fadeInUp" data-wow-delay="0.5s" style="text-shadow: 1px 1px 3px rgba(0,0,0,0.5);">
            End-to-end logistics solutions designed to navigate the complexities of global trade with ease and efficiency.
          </p>
          <div class="flex justify-center gap-8 mt-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.7s">
            <div class="text-center">
              <div class="text-3xl font-bold text-yellow-300">120+</div>
              <div class="text-sm text-gray-300">Countries</div>
            </div>
            <div class="text-center border-l border-r border-gray-500 px-8">
              <div class="text-3xl font-bold text-yellow-300">50K+</div>
              <div class="text-sm text-gray-300">Shipments</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-yellow-300">1500+</div>
              <div class="text-sm text-gray-300">Clients</div>
            </div>
          </div>
        </div>
      </section>
      

      <!-- Services Grid -->
      <section class="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div class="container mx-auto px-6">
          <!-- Section Title -->
          <div class="text-center mb-16 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comprehensive Logistics Solutions</h2>
            <p class="text-gray-600 text-lg max-w-2xl mx-auto">Tailored services to meet all your international trade and supply chain needs</p>
          </div>

          <!-- Services Cards -->
          <div class="space-y-12">
            <div *ngFor="let service of services; let i = index" 
                 class="group wow animate__animated animate__fadeInUp" 
                 [attr.data-wow-delay]="0.2 + i * 0.1 + 's'">
              
              <!-- Service Card -->
              <div class="grid md:grid-cols-2 gap-8 items-center bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100"
                   [class.md:flex-row-reverse]="i % 2 !== 0">
                
                <!-- Image Container -->
                <div [class.md:order-last]="i % 2 !== 0" class="relative overflow-hidden">
                  <!-- Gradient Overlay -->
                  <div class="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                
                  
                  <!-- Service Number Badge -->
                  <div class="absolute top-6 right-6 z-20 bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shadow-lg">
                    {{i + 1}}
                  </div>
                  
                  <!-- Image with Fixed Dimensions -->
                  <div class="aspect-[4/3] w-full overflow-hidden">
                    <img [src]="service.image" 
                         [alt]="service.title" 
                         class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
                  </div>
                </div>

                <!-- Content Container -->
                <div class="p-8 md:p-12">
                  <!-- Service Title -->
                  <h3 class="text-2xl md:text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {{service.title}}
                  </h3>
                  
                  <!-- Service Description -->
                  <p class="text-gray-600 leading-relaxed mb-6">
                    {{service.description}}
                  </p>
                  
                  <!-- Features List -->
                  <div class="space-y-3">
                    <div *ngFor="let feature of service.features; let j = index" 
                         class="flex items-start group/item wow animate__animated animate__fadeInLeft" 
                         [attr.data-wow-delay]="0.3 + i * 0.1 + j * 0.05 + 's'">
                      <div class="flex-shrink-0 w-6 h-6 text-green-500 mt-0.5 transform group-hover/item:scale-125 transition-transform duration-300">
                        <span [innerHTML]="ICONS.check"></span>
                      </div>
                      <span class="ml-3 text-gray-700 group-hover/item:text-gray-900 transition-colors duration-300">{{feature}}</span>
                    </div>
                  </div>

             
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Why Choose Us Section -->
      <section class="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
        <div class="container mx-auto px-6">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Services?</h2>
            <p class="text-blue-100 text-lg max-w-2xl mx-auto">We combine expertise, technology, and dedication to deliver exceptional results</p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div class="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 wow animate__animated animate__fadeInUp" data-wow-delay="0.4s">
              <div class="w-16 h-16 mx-auto mb-4 bg-yellow-300 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 class="text-xl font-bold mb-2">Fast & Reliable</h3>
              <p class="text-blue-100">99.9% on-time delivery with real-time tracking</p>
            </div>

            <div class="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
              <div class="w-16 h-16 mx-auto mb-4 bg-yellow-300 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 class="text-xl font-bold mb-2">Fully Compliant</h3>
              <p class="text-blue-100">Licensed customs brokers ensuring full regulatory compliance</p>
            </div>

            <div class="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 wow animate__animated animate__fadeInUp" data-wow-delay="0.8s">
              <div class="w-16 h-16 mx-auto mb-4 bg-yellow-300 rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
                </svg>
              </div>
              <h3 class="text-xl font-bold mb-2">24/7 Support</h3>
              <p class="text-blue-100">Round-the-clock customer service and expert guidance</p>
            </div>
          </div>
        </div>
      </section>
      
       <!-- CTA Section -->
      <section class="bg-gradient-to-r from-gray-50 to-blue-50 py-20 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
        <div class="container mx-auto px-6 text-center">
          <div class="max-w-3xl mx-auto">
            <div class="inline-block p-3 bg-blue-100 rounded-full mb-6 wow animate__animated animate__bounceIn" data-wow-delay="0.4s">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
              </svg>
            </div>
            
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4 wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
              Have a Specific Logistics Challenge?
            </h2>
            
            <p class="text-lg text-gray-600 mb-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.8s">
              Our experts are ready to build a custom solution that fits your unique supply chain needs. Let's connect and find the best path forward for your business.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center wow animate__animated animate__fadeInUp" data-wow-delay="1s">
              <a href="/contact"
                 class="bg-blue-600 text-white font-bold py-4 px-8 rounded-full text-lg hover:bg-blue-700 transition-all transform hover:scale-105 duration-300 shadow-lg hover:shadow-xl inline-flex items-center justify-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Contact Our Experts
              </a>
              
              <a href="#" 
                 class="bg-white text-blue-600 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-50 transition-all transform hover:scale-105 duration-300 shadow-lg hover:shadow-xl border-2 border-blue-600 inline-flex items-center justify-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
                Download Brochure
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class ServicesComponent implements AfterViewInit {
  @Output() navigateTo = new EventEmitter<string>();
  ICONS = ICONS;
  
  services = [
    {
      title: 'Import Services',
      description: 'We simplify the complexities of bringing goods into the country. From supplier coordination to final delivery, our team manages every step to ensure your imports are timely, compliant, and cost-effective.',
      icon: ICONS.arrowDownLeft,
      image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2070&auto=format&fit=crop',
      features: ['Global Sourcing & Supplier Verification', 'Purchase Order Management', 'Customs & Tariff Classification', 'Warehousing & Distribution']
    },
    {
      title: 'Export Services',
      description: 'Expand your market reach with our comprehensive export solutions. We handle everything from documentation and packaging to international shipping, ensuring your products reach global customers safely and on schedule.',
      icon: ICONS.arrowUpRight,
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop',
      features: ['Export Documentation & Compliance', 'International Market Analysis', 'Secure Crating & Packaging', 'Global Freight Management']
    },
    {
      title: 'Customs Clearance',
      description: 'Navigating customs regulations is critical. Our licensed brokers are experts in tariff laws and trade agreements, working diligently to clear your shipments quickly and prevent costly delays or penalties.',
      icon: ICONS.shieldCheck,
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop',
      features: ['Tariff & Duty Assessment', 'Regulatory Compliance Audits', 'Automated Brokerage Interface (ABI)', 'Bonded Warehouse Entries']
    },
    {
      title: 'Freight Forwarding',
      description: 'Get the best combination of cost, speed, and reliability for your cargo. We leverage our vast network of air, sea, and land carriers to manage your freight, providing full visibility from origin to destination.',
      icon: ICONS.boxes,
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
      features: ['Air, Sea & Land Freight Options', 'Real-time Shipment Tracking', 'Cargo Insurance', 'Less-than-Container Load (LCL) & Full-Container Load (FCL)']
    },
    {
      title: 'Supply Chain Consulting',
      description: 'Optimize your entire logistics network with our expert consulting. We analyze your supply chain to identify inefficiencies, reduce costs, and implement strategies that enhance performance and resilience.',
      icon: ICONS.network,
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop',
      features: ['Network Optimization Analysis', 'Inventory Management Solutions', 'Risk Assessment & Mitigation', 'Technology Integration (WMS, TMS)']
    }
  ];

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
}
