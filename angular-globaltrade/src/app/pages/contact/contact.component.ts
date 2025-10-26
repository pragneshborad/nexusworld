import {
  Component,
  ChangeDetectionStrategy,
  signal,
  AfterViewInit,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ICONS } from '../../shared/icons';
import { ContactService, ContactFormData } from '../../services/contact.service';
import { ActivatedRoute } from '@angular/router';

declare const WOW: any;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
  <div class="bg-white">
      <!-- Banner Header -->
      <section class="relative text-white py-32 overflow-hidden wow animate__animated animate__fadeIn" data-wow-duration="1.2s">
        <div class="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
        <div class="absolute inset-0 opacity-20">
          <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074&auto=format&fit=crop');"></div>
        </div>
        <div class="container mx-auto px-6 text-center relative">
          <h1 class="text-4xl md:text-5xl font-extrabold wow animate__animated animate__fadeInDown" data-wow-delay="0.3s" style="text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);">
            Get in <span class="text-yellow-300">Touch</span>
          </h1>
          <p class="text-lg mt-4 max-w-3xl mx-auto wow animate__animated animate__fadeInUp" data-wow-delay="0.5s" style="text-shadow: 1px 1px 3px rgba(0,0,0,0.5);">
            We're here to help with all your import-export needs. Whether you have a question, a project, or just want to learn more, our team is ready to connect with you.
          </p>
          <div class="flex justify-center gap-8 mt-8 wow animate__animated animate__fadeInUp" data-wow-delay="0.7s">
            <div class="text-center">
              <div class="text-3xl font-bold text-yellow-300">24/7</div>
              <div class="text-sm text-gray-300">Support</div>
            </div>
            <div class="text-center border-l border-r border-gray-500 px-8">
              <div class="text-3xl font-bold text-yellow-300">&lt;24h</div>
              <div class="text-sm text-gray-300">Response Time</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-yellow-300">120+</div>
              <div class="text-sm text-gray-300">Countries</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section class="bg-gradient-to-b from-gray-50 to-white py-16 md:py-24">
        <div class="container mx-auto px-6">
          <div class="grid lg:grid-cols-3 gap-12">
            
            <!-- Contact Form -->
            <div class="lg:col-span-2">
              <div class="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
                <div class="flex items-center gap-3 mb-8">
                  <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <h2 class="text-2xl font-bold text-gray-800">Send us a Message</h2>
                </div>

                <!-- Success Message -->
                <div *ngIf="showSuccessMessage()" class="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg animate-slideInDown">
                  <div class="flex items-center">
                    <svg class="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <p class="text-green-700 font-semibold">{{ successMessage() }}</p>
                  </div>
                </div>

                <!-- Error Message -->
                <div *ngIf="showErrorMessage()" class="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-slideInDown">
                  <div class="flex items-center">
                    <svg class="w-6 h-6 text-red-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <p class="text-red-700 font-semibold">{{ errorMessage() }}</p>
                  </div>
                </div>

                <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="space-y-6">
                   <div class="grid sm:grid-cols-2 gap-6">
                      <div class="group">
                        <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                        <div class="relative">
                          <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" [innerHTML]="ICONS.users"></span>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            [(ngModel)]="formData.name"
                            required
                            class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            [class.border-red-500]="contactForm.submitted && !formData.name"
                            placeholder="John Doe">
                        </div>
                      </div>
                      <div class="group">
                        <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                        <div class="relative">
                          <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" [innerHTML]="ICONS.mail"></span>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            [(ngModel)]="formData.email"
                            required
                            email
                            class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            [class.border-red-500]="contactForm.submitted && !formData.email"
                            placeholder="john@example.com">
                        </div>
                      </div>
                   </div>
                   
                   <div class="group">
                     <label for="company" class="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                     <div class="relative">
                       <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5">
                         <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                         </svg>
                       </span>
                       <input
                         type="text"
                         id="company"
                         name="company"
                         [(ngModel)]="formData.company"
                         class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                         placeholder="Your Company">
                     </div>
                   </div>
                   
                   <div class="group">
                     <label for="subject" class="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                     <div class="relative">
                       <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5">
                         <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                         </svg>
                       </span>
                       <input
                         type="text"
                         id="subject"
                         name="subject"
                         [(ngModel)]="formData.subject"
                         required
                         class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                         [class.border-red-500]="contactForm.submitted && !formData.subject"
                         placeholder="How can we help?">
                     </div>
                   </div>
                   
                   <div class="group">
                     <label for="message" class="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                     <textarea
                       id="message"
                       name="message"
                       [(ngModel)]="formData.message"
                       required
                       rows="5"
                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                       [class.border-red-500]="contactForm.submitted && !formData.message"
                       placeholder="Tell us about your needs..."></textarea>
                   </div>
                   
                   <div>
                     <button
                       type="submit"
                       [disabled]="isSubmitting()"
                       class="w-full flex justify-center items-center gap-3 py-4 px-6 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                       <span *ngIf="!isSubmitting()" class="flex items-center gap-2">
                         <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                         </svg>
                         Send Message
                       </span>
                       <span *ngIf="isSubmitting()" class="flex items-center gap-2">
                         <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                           <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                           <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                         </svg>
                         Sending...
                       </span>
                     </button>
                   </div>
                </form>
              </div>
            </div>

            <!-- Contact Info Sidebar -->
            <div class="space-y-6">
              <!-- Contact Information Card -->
              <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 wow animate__animated animate__fadeInUp" data-wow-delay="0.4s">
                <div class="flex items-center gap-3 mb-6">
                  <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h3 class="text-xl font-bold text-gray-800">Contact Info</h3>
                </div>
                <div class="space-y-4">
                  <a href="#" class="flex items-start p-3 rounded-xl hover:bg-blue-50 transition-all duration-300 group">
                    <span class="w-6 h-6 mr-3 mt-1 text-blue-600 group-hover:scale-110 transition-transform duration-300" [innerHTML]="ICONS.mapPin"></span>
                    <div>
                      <p class="font-semibold text-gray-900 mb-1">Address</p>
                      <p class="text-gray-600 text-sm">123 Trade Tower, Business Bay<br>Dubai, UAE</p>
                    </div>
                  </a>
                  <a href="mailto:contact@globaltrade.com" class="flex items-start p-3 rounded-xl hover:bg-blue-50 transition-all duration-300 group">
                    <span class="w-6 h-6 mr-3 mt-1 text-blue-600 group-hover:scale-110 transition-transform duration-300" [innerHTML]="ICONS.mail"></span>
                    <div>
                      <p class="font-semibold text-gray-900 mb-1">Email</p>
                      <p class="text-blue-600 text-sm group-hover:underline">contact@globaltrade.com</p>
                    </div>
                  </a>
                  <a href="tel:+97141234567" class="flex items-start p-3 rounded-xl hover:bg-blue-50 transition-all duration-300 group">
                    <span class="w-6 h-6 mr-3 mt-1 text-blue-600 group-hover:scale-110 transition-transform duration-300" [innerHTML]="ICONS.phone"></span>
                    <div>
                      <p class="font-semibold text-gray-900 mb-1">Phone</p>
                      <p class="text-blue-600 text-sm group-hover:underline">+971 4 123 4567</p>
                    </div>
                  </a>
                </div>
              </div>

              <!-- Office Hours Card -->
              <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white hover:shadow-xl transition-all duration-300 wow animate__animated animate__fadeInUp" data-wow-delay="0.6s">
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h3 class="text-xl font-bold">Office Hours</h3>
                </div>
                <div class="space-y-3">
                  <div class="flex justify-between items-center">
                    <span class="text-blue-100">Sunday - Thursday</span>
                    <span class="font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-blue-100">Time Zone</span>
                    <span class="font-semibold">GMT+4</span>
                  </div>
                  <div class="pt-3 border-t border-white/20">
                    <p class="text-blue-100 text-sm">Friday & Saturday: Closed</p>
                  </div>
                </div>
              </div>

              <!-- Social Media Card -->
              <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 wow animate__animated animate__fadeInUp" data-wow-delay="0.8s">
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/>
                    </svg>
                  </div>
                  <h3 class="text-xl font-bold text-gray-800">Follow Us</h3>
                </div>
                <div class="flex gap-3">
                  <a href="#" class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href="#" class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all duration-300 transform hover:scale-110">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                  </a>
                  <a href="#" class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-700 hover:text-white transition-all duration-300 transform hover:scale-110">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a href="#" class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all duration-300 transform hover:scale-110">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Map Section -->
      <section class="bg-white py-16 md:py-24">
        <div class="container mx-auto px-6">
           <div class="text-center mb-12 wow animate__animated animate__fadeInUp">
             <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Global Offices</h2>
             <p class="text-gray-600 max-w-2xl mx-auto">With offices worldwide, we're always close to where you need us.</p>
           </div>
           <div class="bg-gray-200 rounded-2xl shadow-2xl overflow-hidden h-96 wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
                <img src="https://placehold.co/1200x400/E2E8F0/4A5568?text=Map+of+Global+Office+Locations" alt="Map of global offices" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700">
           </div>
        </div>
      </section>
      
      <!-- FAQ Section -->
      <section class="bg-gray-50 py-16 md:py-24">
        <div class="container mx-auto px-6 max-w-4xl">
            <div class="text-center mb-12 wow animate__animated animate__fadeInUp">
              <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
              <p class="text-gray-600">Find answers to common questions about our services</p>
            </div>
            <div class="space-y-4">
              <div *ngFor="let faq of faqs(); let i = index" 
                   class="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 wow animate__animated animate__fadeInUp"
                   [attr.data-wow-delay]="0.1 + (i * 0.05) + 's'">
                  <button (click)="toggleFaq(i)" 
                          class="w-full flex justify-between items-center text-left p-6 focus:outline-none group">
                    <span class="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{{faq.question}}</span>
                    <span class="transform transition-transform duration-300 flex-shrink-0 ml-4 w-6 h-6 text-gray-400" 
                          [class.rotate-180]="faq.open" 
                          [innerHTML]="ICONS.chevronDown"></span>
                  </button>
                  <div class="overflow-hidden transition-all duration-500 ease-in-out" 
                       [style.max-height]="faq.open ? '300px' : '0'">
                      <p class="px-6 pb-6 text-gray-600 leading-relaxed">{{faq.answer}}</p>
                  </div>
              </div>
            </div>
        </div>
      </section>
  </div>
  `,
  styles: [`
    @keyframes slideInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-slideInDown {
      animation: slideInDown 0.5s ease-out;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent implements OnInit, AfterViewInit {
  ICONS = ICONS;

  formData: ContactFormData = {
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  };

  isSubmitting = signal(false);
  showSuccessMessage = signal(false);
  showErrorMessage = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  faqs = signal([
    { question: 'What information do I need to get a shipping quote?', answer: 'To provide an accurate quote, we typically need the origin and destination addresses, the dimensions and weight of the cargo, the type of goods, and your desired shipping mode (air, sea, or land).', open: false },
    { question: 'How can I track my shipment?', answer: 'Once your shipment is confirmed, you will receive access to our Client Portal where you can find real-time tracking information, view shipment history, and see important documents.', open: false },
    { question: 'Do you handle customs clearance for all types of products?', answer: 'Yes, our licensed customs brokers are experienced in handling a wide variety of goods across numerous industries. We manage all necessary documentation and ensure compliance with the specific regulations of the import/export countries.', open: false },
    { question: 'What countries do you ship to?', answer: 'We have a robust global network and can facilitate shipments to over 120 countries across all continents. Please contact us with your specific destination for more details.', open: false },
  ]);

  constructor(
    private contactService: ContactService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Check for product query parameter and auto-fill subject
    this.route.queryParams.subscribe(params => {
      const productName = params['product'];
      if (productName) {
        this.formData.subject = `Quote Request for ${productName}`;
      }
    });
  }

  ngAfterViewInit() {
    // Initialize WOW.js for scroll animations
    setTimeout(() => {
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
    }, 100);
  }

  onSubmit() {
    // Reset messages
    this.showSuccessMessage.set(false);
    this.showErrorMessage.set(false);

    // Validate form
    if (!this.formData.name || !this.formData.email || !this.formData.subject || !this.formData.message) {
      this.errorMessage.set('Please fill in all required fields.');
      this.showErrorMessage.set(true);
      return;
    }

    this.isSubmitting.set(true);

    this.contactService.submitContactForm(this.formData).subscribe({
      next: (response) => {
        this.isSubmitting.set(false);
        if (response.success) {
          this.successMessage.set(response.message);
          this.showSuccessMessage.set(true);
          // Reset form
          this.formData = {
            name: '',
            email: '',
            company: '',
            subject: '',
            message: ''
          };
          // Auto hide success message after 5 seconds
          setTimeout(() => {
            this.showSuccessMessage.set(false);
          }, 5000);
        } else {
          this.errorMessage.set(response.message);
          this.showErrorMessage.set(true);
        }
      },
      error: (error) => {
        this.isSubmitting.set(false);
        this.errorMessage.set('An error occurred while sending your message. Please try again later.');
        this.showErrorMessage.set(true);
        console.error('Error submitting contact form:', error);
      }
    });
  }

  toggleFaq(index: number) {
    this.faqs.update(currentFaqs =>
      currentFaqs.map((faq, i) => ({
        ...faq,
        open: i === index ? !faq.open : false
      }))
    );
  }
}
