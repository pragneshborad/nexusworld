import {
  Component,
  ChangeDetectionStrategy,
  Output,
  EventEmitter,
  AfterViewInit,
  ViewChild,
  ElementRef,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import Swiper from 'swiper';
import { SwiperOptions } from 'swiper/types';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ICONS } from '../../../shared/icons';

declare const WOW: any;

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, TranslateModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <main>
      <!-- Hero Section -->
      <section class=" relative text-white min-h-[90vh] flex items-center overflow-hidden wow animate__animated animate__fadeIn" data-wow-duration="1s">
        <video #videoPlayer autoplay loop muted playsinline
               class="absolute z-0 w-auto min-w-full min-h-full max-w-none opacity-40">
          <source src="assets/nexusworldvideo.mp4" type="video/mp4">
          Your browser does not support the video tag.
        </video>

        <!-- Overlay for background visibility -->
        <div class="absolute inset-0 bg-gradient-to-br from-gray-900/70 via-black/70 to-gray-800/70 z-[1]"></div>

        <div class="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <!-- Text Content -->
          <div class="text-center md:text-left wow animate__animated animate__fadeInLeft" data-wow-delay="0.3s">
            <h1 class="text-4xl md:text-6xl font-extrabold mb-6 leading-tight wow animate__animated animate__fadeInDown" data-wow-delay="0.5s">
              Seamless <span class="text-yellow-300">Global Trade,</span> Simplified for You
            </h1>
            <p class="text-lg md:text-xl mb-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.7s">
              Your trusted partner in <span class="text-yellow-300">import and export</span> solutions, connecting your business to the world.
            </p>
            <div class="flex flex-col sm:flex-row md:justify-start justify-center items-center gap-4 wow animate__animated animate__fadeInUp" data-wow-delay="0.9s">
              <a routerLink="/services"
                 class="bg-white text-blue-700 font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 hover:text-blue-900 transition-all transform hover:scale-105 duration-300 shadow-xl cursor-pointer">
                Explore Services
              </a>
              <button (click)="openChat.emit()"
                      class="bg-blue-500/20 backdrop-blur-sm border-2 border-yellow-300/50 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 hover:text-blue-900 hover:border-yellow-300 transition-all transform hover:scale-105 duration-300 shadow-xl flex items-center">
                <span class="w-6 h-6 mr-2 -ml-1" [innerHTML]="ICONS.sparkles"></span>
                Ask our AI Assistant
              </button>
            </div>
          </div>

          <!-- Chatbot Illustration -->
          <div class="hidden md:flex justify-center items-center wow animate__animated animate__fadeInRight" data-wow-delay="0.5s">
            <div class="relative">
              <!-- Animated circles in background -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-64 h-64 bg-blue-500/20 rounded-full animate-pulse-slow"></div>
              </div>
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-80 h-80 bg-yellow-300/10 rounded-full animate-pulse-slower"></div>
              </div>

              <!-- Chatbot Image -->
              <div class="relative z-10 bg-white/10 backdrop-blur-md rounded-3xl p-8 border-2 border-white/20 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img src="assets/chatbot-illustration.png" alt="AI Assistant" class="w-64 h-64 object-contain drop-shadow-2xl"
                     onerror="this.src='https://placehold.co/400x400/3B82F6/FFFFFF?text=AI+Assistant'">
                <div class="absolute -top-4 -right-4 bg-yellow-300 text-blue-900 font-bold px-4 py-2 rounded-full shadow-lg animate-bounce">
                  24/7 Available
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section #statsSection class="py-20 bg-white">
        <div class="container mx-auto px-6">
          <div class="text-center mb-16 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Track Record</h2>
            <p class="text-gray-600 text-lg max-w-2xl mx-auto">Delivering excellence in global trade and logistics</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <!-- Countries Card -->
            <div class="bg-gray-50 border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 wow animate__animated animate__fadeInUp" data-wow-delay="0.4s">
              <div class="flex items-center justify-center mb-6">
                <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-full p-6 shadow-lg">
                  <svg class="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                  </svg>
                </div>
              </div>
              <div class="text-center">
                <h3 #countries class="text-4xl font-bold text-gray-900 mb-2">0+</h3>
                <p class="text-gray-600 font-medium mb-2">Countries Served</p>
                <p class="text-gray-500 text-sm">Global presence across continents</p>
              </div>
            </div>

            <!-- Shipments Card -->
            <div class="bg-gray-50 border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
              <div class="flex items-center justify-center mb-6">
                <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-full p-6 shadow-lg">
                  <svg class="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 18.5a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 1.5-1.5 1.5 1.5 0 0 1 1.5 1.5 1.5 1.5 0 0 1-1.5 1.5m1.5-9l1.96 2.5H17V9.5m-11 9A1.5 1.5 0 0 1 4.5 17 1.5 1.5 0 0 1 6 15.5 1.5 1.5 0 0 1 7.5 17 1.5 1.5 0 0 1 6 18.5M20 8h-3V4H3c-1.11 0-2 .89-2 2v11h2a3 3 0 0 0 3 3 3 3 0 0 0 3-3h6a3 3 0 0 0 3 3 3 3 0 0 0 3-3h2v-5l-3-4z"/>
                  </svg>
                </div>
              </div>
              <div class="text-center">
                <h3 #shipments class="text-4xl font-bold text-gray-900 mb-2">0+</h3>
                <p class="text-gray-600 font-medium mb-2">Shipments Delivered</p>
                <p class="text-gray-500 text-sm">Successful deliveries worldwide</p>
              </div>
            </div>

            <!-- Clients Card -->
            <div class="bg-gray-50 border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 wow animate__animated animate__fadeInUp" data-wow-delay="0.8s">
              <div class="flex items-center justify-center mb-6">
                <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-full p-6 shadow-lg">
                  <svg class="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                </div>
              </div>
              <div class="text-center">
                <h3 #clients class="text-4xl font-bold text-gray-900 mb-2">0+</h3>
                <p class="text-gray-600 font-medium mb-2">Satisfied Clients</p>
                <p class="text-gray-500 text-sm">Trust built over the years</p>
              </div>
            </div>
          </div>

          <!-- Additional info bar -->
          <div class="bg-gray-50 border border-gray-200 rounded-lg p-6 wow animate__animated animate__fadeInUp" data-wow-delay="1.0s">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div class="border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0">
                <p class="text-2xl font-bold text-gray-900 mb-1">24/7</p>
                <p class="text-gray-600 text-sm">Customer Support</p>
              </div>
              <div class="border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0">
                <p class="text-2xl font-bold text-gray-900 mb-1">99.9%</p>
                <p class="text-gray-600 text-sm">On-Time Delivery</p>
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 mb-1">15+</p>
                <p class="text-gray-600 text-sm">Years of Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Global Reach Section -->
      <section class="py-20 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
        <div class="container mx-auto px-6 text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4 wow animate__animated animate__fadeInUp" data-wow-delay="0.4s">Our Global Reach</h2>
          <p class="text-lg text-gray-600 mb-12 max-w-2xl mx-auto wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
            We operate a vast network, ensuring your cargo reaches its destination efficiently, anywhere in the world.
          </p>
          <div class="max-w-5xl mx-auto wow animate__animated animate__zoomIn" data-wow-delay="0.8s">
            <img src="assets/worldmap.png" alt="Global network connections" class="w-full h-auto rounded-lg shadow-2xl">
          </div>
        </div>
      </section>

      <!-- Core Services Section -->
      <section class="bg-gradient-to-b from-gray-50 to-white py-20 relative overflow-hidden">
        <!-- Decorative Background -->
        <div class="absolute top-0 left-0 w-full h-full opacity-40">
          <div class="absolute top-10 right-20 w-64 h-64 bg-blue-200 rounded-full blur-3xl"></div>
          <div class="absolute bottom-10 left-20 w-64 h-64 bg-yellow-200 rounded-full blur-3xl"></div>
        </div>

        <div class="container mx-auto px-6 relative z-10">
          <div class="text-center mb-16 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span class="text-blue-600">Core Services</span>
            </h2>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive solutions to meet all your international trade needs.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            <div *ngFor="let service of featuredServices; let i = index"
                 class="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col transform hover:-translate-y-3 wow animate__animated animate__fadeInUp"
                 [attr.data-wow-delay]="0.4 + i * 0.2 + 's'">
              <div class="relative overflow-hidden rounded-t-2xl">
                <img [src]="service.image" [alt]="service.title" class="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110">
                <!-- Gradient Overlay on Hover -->
                <div class="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <!-- Icon with animation - moved outside image container -->
              <div class="relative flex justify-center -mt-10 mb-6 z-20">
                <div class="bg-white rounded-2xl p-2 shadow-2xl">
                  <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <img [src]="service.icon" [alt]="service.title + ' icon'" class="w-12 h-12 object-contain brightness-0 invert">
                  </div>
                </div>
              </div>

              <div class="px-8 pb-8 text-center flex-grow flex flex-col relative">
                <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{{ service.title }}</h3>
                <p class="text-gray-600 mb-6 flex-grow leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{{ service.description }}</p>
                <a [routerLink]="service.route"
                   class="mt-auto inline-flex items-center justify-center gap-2 text-blue-600 font-semibold hover:text-white bg-blue-50 hover:bg-blue-600 px-6 py-3 rounded-full transition-all duration-300 group-hover:shadow-lg">
                  Learn More
                  <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </a>

                <!-- Decorative corner accent -->
                <div class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-300/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials Section with Swiper -->
      <section class="bg-gradient-to-b from-white via-blue-50/30 to-white py-20 overflow-hidden relative">
        <!-- Decorative elements -->
        <div class="absolute top-20 left-10 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        <div class="absolute bottom-20 right-10 w-40 h-40 bg-yellow-100 rounded-full blur-3xl opacity-30"></div>

        <div class="container mx-auto px-6 text-center relative z-10">
          <div class="mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
              What our <span class="text-blue-600">clients</span> say about us
            </h2>
            <p class="text-gray-600 max-w-2xl mx-auto wow animate__animated animate__fadeInUp" data-wow-delay="0.4s">
              Loraic Air freight service deliver the knowledge & opportunity to optimize every mile on every lane.
            </p>
          </div>

          <!-- Swiper Container -->
          <div class="testimonial-swiper swiper max-w-7xl mx-auto px-4 md:px-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
            <div class="swiper-wrapper items-stretch">
              <div *ngFor="let testimonial of testimonials" class="swiper-slide">
                <div class="group relative bg-white p-8 pt-12 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2">

                  <!-- Quote icon with glow effect -->
                  <div class="absolute -top-6 left-1/2 -translate-x-1/2">
                    <div class="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-xl shadow-xl group-hover:shadow-blue-300/50 transition-all duration-500 group-hover:scale-110">
                      <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                      </svg>
                    </div>
                  </div>

                  <!-- Testimonial title and stars -->
                  <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">Great Service</h3>
                  <div class="flex justify-center gap-1 mb-6">
                    <span *ngFor="let star of [1,2,3,4,5]; let i = index"
                          class="text-yellow-400 text-xl transform transition-all duration-300 group-hover:scale-125"
                          [style.transition-delay]="i * 50 + 'ms'">★</span>
                  </div>

                  <!-- Testimonial text -->
                  <p class="text-gray-600 mb-8 leading-relaxed text-base flex-grow group-hover:text-gray-700 transition-colors duration-300">
                    "{{ testimonial.quote }}"
                  </p>

                  <!-- Name and designation -->
                  <div class="mt-auto pt-6 border-t border-gray-200 group-hover:border-blue-200 transition-colors duration-300">
                    <p class="font-bold text-blue-600 text-lg mb-1 group-hover:text-blue-700">{{ testimonial.name }}</p>
                    <p class="text-gray-500 text-sm">{{ testimonial.title }}</p>
                  </div>

                  <!-- Hover accent -->
                  <div class="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                </div>
              </div>
            </div>

            <!-- Pagination dots -->
            <div class="swiper-pagination mt-12"></div>
          </div>
        </div>
      </section>

      <!-- Partners Section -->
      <section class="bg-gray-50 py-16 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
        <div class="container mx-auto px-6">
          <h3 class="text-center text-gray-700 text-xl font-semibold mb-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.4s">Trusted by industry leaders and partners worldwide</h3>
          <div class="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=GlobalCorp" alt="GlobalCorp Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=ShipMax" alt="ShipMax Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=OceanLink" alt="OceanLink Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=AirSwift" alt="AirSwift Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=CargoHub" alt="CargoHub Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=TradeWise" alt="TradeWise Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=PortNet" alt="PortNet Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <img src="https://placehold.co/150x60/666666/FFFFFF?text=FreightPro" alt="FreightPro Logo" class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
          </div>
        </div>
      </section>

     
    </main>
  `,
  styles: [`
    @keyframes fade-in-down{0%{opacity:0;transform:translateY(-20px)}100%{opacity:1;transform:translateY(0)}}
    @keyframes fade-in-up{0%{opacity:0;transform:translateY(20px)}100%{opacity:1;transform:translateY(0)}}
    .animate-fade-in-down{animation:fade-in-down .8s ease-out forwards}
    .animate-fade-in-up{animation:fade-in-up .8s ease-out .4s forwards}

    @keyframes pulse {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.1); }
    }

    .animate-pulse {
      animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    /* Custom pulse animations for hero */
    @keyframes pulse-slow {
      0%, 100% { opacity: 0.2; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.05); }
    }

    @keyframes pulse-slower {
      0%, 100% { opacity: 0.1; transform: scale(1); }
      50% { opacity: 0.2; transform: scale(1.08); }
    }

    .animate-pulse-slow {
      animation: pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .animate-pulse-slower {
      animation: pulse-slower 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    /* Swiper custom styles */
    .testimonial-swiper {
      padding: 50px 0;
    }

    .testimonial-swiper .swiper-wrapper {
      padding-bottom: 20px;
      padding-top: 20px;
    }

    .testimonial-swiper .swiper-slide {
      height: auto;
    }

    .testimonial-swiper .swiper-pagination {
      position: relative;
      bottom: 0;
    }

    .testimonial-swiper .swiper-pagination-bullet {
      width: 12px;
      height: 12px;
      background: #cbd5e0;
      opacity: 1;
      transition: all 0.3s ease;
      margin: 0 6px;
    }

    .testimonial-swiper .swiper-pagination-bullet-active {
      background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
      width: 32px;
      border-radius: 6px;
      box-shadow: 0 2px 8px rgba(37, 99, 235, 0.4);
    }

    /* Hide navigation buttons */
    .testimonial-swiper .swiper-button-next,
    .testimonial-swiper .swiper-button-prev {
      display: none;
    }

    /* Smooth transitions */
    * {
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements AfterViewInit {
  @Output() openChat = new EventEmitter<void>();
  @ViewChild('statsSection') statsSection!: ElementRef;
  @ViewChild('countries') countriesEl!: ElementRef;
  @ViewChild('shipments') shipmentsEl!: ElementRef;
  @ViewChild('clients') clientsEl!: ElementRef;
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;

  ICONS = ICONS;

  featuredServices = [
    { title: 'Ship Freight', route: '/services', description: 'Reliable and cost-effective sea freight solutions for your global shipping needs.', icon: 'assets/ship.png', image: 'assets/service-ship.jpg' },
    { title: 'Air Freight', route: '/services', description: 'Fast and secure air freight services to connect your business to the world market quickly.', icon: 'assets/airplane.png', image: 'assets/service-air.jpg' },
    { title: 'Truck Freight', route: '/services', description: 'Efficient and flexible road transport for domestic and cross-border logistics.', icon: 'assets/delivery-truck.png', image: 'assets/service-truck.jpg' }
  ];

  testimonials = [
    { name:'John Doe', title:'CEO, Tech Innovators', quote:'GlobalTrade transformed our supply chain. Their efficiency and communication are second to none.', avatar:'https://placehold.co/100x100/EBF8FF/3182CE?text=JD' },
    { name:'Pragnesh Garcia', title:'Supply Chain Mgr, Fashion Co.', quote:'The team is incredibly knowledgeable about customs regulations, saving us time and money.', avatar:'https://placehold.co/100x100/EBF8FF/3182CE?text=PG' },
    { name:'Maria Garcia', title:'Supply Chain Mgr, Fashion Co.', quote:'The team is incredibly knowledgeable about customs regulations, saving us time and money.', avatar:'https://placehold.co/100x100/EBF8FF/3182CE?text=MG' },
    { name:'Ahmed Khan', title:'Owner, Fine Foods Ltd.', quote:'Partnering with them was the best decision for our international expansion. Truly reliable.', avatar:'https://placehold.co/100x100/EBF8FF/3182CE?text=AK' }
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

    // Play video
    try {
      const video: HTMLVideoElement = this.videoPlayer.nativeElement;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) playPromise.catch(err => console.error('Autoplay prevented', err));
    } catch (e) { console.error('Video play error', e); }

    // Animate stats
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateStats();
          observer.unobserve(this.statsSection.nativeElement);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(this.statsSection.nativeElement);

    // Swiper initialization
    const swiper = new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      centeredSlides: false,
      loop: true,
      loopAdditionalSlides: 2,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      speed: 600,
      watchOverflow: true,
      breakpoints: {
        640: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
        dynamicMainBullets: 3,
      },
      grabCursor: true,
    });
  }

  animateStats() {
    this.animateValue(this.countriesEl, 120, 2000, '+');
    this.animateValue(this.shipmentsEl, 50000, 2000, '+');
    this.animateValue(this.clientsEl, 1500, 2000, '+');
  }

  animateValue(el: ElementRef, end: number, duration: number, suffix: string = '') {
    let startTimestamp: number | null = null;
    const start = 0;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentValue = Math.floor(progress * (end - start) + start);
      el.nativeElement.innerHTML = `${currentValue.toLocaleString()}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }
}
