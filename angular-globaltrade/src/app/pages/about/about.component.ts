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
  selector: 'app-about', 
  standalone: true, 
  imports: [CommonModule],
  template: `
    <div class="bg-white">
      <!-- Page Header -->
      <section class="relative text-white py-32 overflow-hidden group wow animate__animated animate__fadeIn" data-wow-duration="1.5s" data-wow-delay="0.2s">
        <div class="absolute inset-0 bg-cover bg-center bg-image-zoom" style="background-image: url('assets/team.jpg');"></div>
        <div class="absolute inset-0 bg-black opacity-50"></div>
        <div class="container mx-auto px-6 text-center relative">
          <h1 class="text-4xl md:text-5xl font-extrabold wow animate__animated animate__fadeInUp" data-wow-delay="0.5s" style="text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);">About <span style="color:rgb(255, 230, 0);">Nexus World</span></h1>
          <p class="text-lg mt-4 max-w-3xl mx-auto wow animate__animated animate__fadeInUp" data-wow-delay="0.8s" style="text-shadow: 1px 1px 3px rgba(0,0,0,0.5);">Pioneering global commerce with integrity, innovation, and unparalleled expertise for over two decades.</p>
        </div>
      </section>

      <!-- Company History & Mission -->
      <section class="py-16 md:py-24 wow animate__animated animate__fadeInUp" data-wow-delay="0.4s">
        <div class="container mx-auto px-6">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="prose lg:prose-lg max-w-none text-gray-700">
              <h2 class="text-3xl font-bold text-gray-800">Our Journey</h2>
              <p>Founded in 2005, Nexus World. began with a simple yet powerful vision: to make international trade accessible, efficient, and reliable for businesses of all sizes. Starting with a small team in a single office, we navigated the complexities of global logistics with a commitment to customer success. Today, we are a recognized leader in the import-export industry, with a network spanning every major continent.</p>
              
              <div class="mt-8 flex items-start p-6 bg-blue-50 rounded-lg">
                <div class="flex-shrink-0 text-blue-600 w-12 h-12" [innerHTML]="ICONS.mission"></div>
                <div class="ml-4">
                  <h3 class="text-2xl font-bold text-blue-600">Our Mission</h3>
                  <p>To empower businesses to thrive in the global marketplace by providing seamless, intelligent, and transparent logistics solutions, driven by technology and a relentless dedication to our clients' success.</p>
                </div>
              </div>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Our Office" class="rounded-lg shadow-xl w-full h-auto transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            </div>
          </div>
        </div>
      </section>

      <!-- Leadership/Team Section -->
      <section class="bg-gray-50 py-16 md:py-24 wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
        <div class="container mx-auto px-6 text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-12">Meet Our Leaders</h2>
          <div class="flex flex-wrap justify-center gap-8">
            <div *ngFor="let member of team; let i = index"
                 class="bg-white p-6 rounded-lg shadow-md text-center group w-full sm:w-1/2 lg:w-1/4 max-w-sm transition-all duration-300 hover:scale-105 hover:shadow-xl wow animate__animated animate__fadeInUp"
                 [attr.data-wow-delay]="0.8 + i * 0.2 + 's'">
              <img [src]="member.avatar" [alt]="member.name" class="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-200 group-hover:border-blue-500 transition-all duration-300">
              <h3 class="text-xl font-bold text-gray-900">{{ member.name }}</h3>
              <p class="text-blue-600 font-semibold">{{ member.title }}</p>
              <p class="text-gray-500 text-sm mt-2">{{ member.bio }}</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Certifications & Licenses -->
      <section class="py-16 md:py-24 wow animate__animated animate__fadeInUp" data-wow-delay="0.8s">
        <div class="container mx-auto px-6">
          <div class="text-center">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Commitment to Excellence</h2>
            <p class="text-lg text-gray-600 max-w-3xl mx-auto mb-12 wow animate__animated animate__fadeInUp" data-wow-delay="0.8s">We adhere to the highest industry standards, ensuring your shipments are handled with full compliance and professionalism.</p>
          </div>
          <div class="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            <div *ngFor="let cert of certifications; let i = index" class="bg-white p-6 rounded-lg shadow-lg border border-gray-100 flex flex-col items-center justify-center wow animate__animated animate__fadeInUp"
                 [attr.data-wow-delay]="1.2 + i * 0.2 + 's'">
                <div class="text-blue-600 w-12 h-12 mb-3" [innerHTML]="ICONS.award"></div>
                <h3 class="font-semibold text-gray-700">{{ cert }}</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class AboutComponent implements AfterViewInit {
  ICONS = ICONS;
  team = [
    { name: 'Jenil Vora', title: 'Co - Founder & CEO', avatar: 'https://placehold.co/200x200/EBF8FF/3182CE?text=JV', bio: 'With over 15 years in logistics, Jenil leads with a vision for innovation and client-centric solutions.' },
    { name: 'Charchil Radadiya', title: 'Co - Founder & Chief Operations Officer', avatar: 'https://placehold.co/200x200/EBF8FF/3182CE?text=CR', bio: 'Charchil orchestrates our global operations, ensuring efficiency and reliability at every step.' },
    // { name: 'Sarah Irons', title: 'Head of Global Trade', avatar: 'https://placehold.co/200x200/EBF8FF/3182CE?text=SI', bio: 'An expert in international trade law, Sarah navigates complex regulations to ensure compliance.' },
    { name: 'Pragnesh Borad', title: 'Director of Technology', avatar: 'https://placehold.co/200x200/EBF8FF/3182CE?text=PB', bio: 'Pragnesh drives our tech-forward approach, integrating AI and data for smarter logistics.' },
  ];
  certifications = [
    'ISO 9001:2015 Certified',
    'Authorized Economic Operator (AEO)',
    'IATA Certified Agent',
    'Customs Broker License',
    'C-TPAT Validated',
    'Logistics & Supply Chain Certified'
  ];

  ngAfterViewInit() {
    // Initialize WOW.js after the view is ready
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
