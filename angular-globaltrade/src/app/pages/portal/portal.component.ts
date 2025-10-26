import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ICONS } from '../../shared/icons';
import { PortalService } from '../../services/portal.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-portal',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './portal.component.html',
  styleUrls: ['./portal.component.css']
})
export class PortalComponent implements OnInit {
  ICONS = ICONS;
  activeView = signal('dashboard');
  portalService = inject(PortalService);
  isMenuOpen = false;

  // Get data directly from the service's signals
  shipments = this.portalService.shipments;
  quotations = this.portalService.quotations;
  
  // Invoices can be fetched once
  invoices$: Observable<any[]>;
  recommendations$: Observable<any[]>;

  menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ICONS.dashboard },
    { id: 'rfq', label: 'Request for Quotation', icon: ICONS.fileText },
    { id: 'shipments', label: 'Shipments', icon: ICONS.truck },
    { id: 'payments', label: 'Payments', icon: ICONS.creditCard },
  ];

  rfqForm: FormGroup;

  constructor() {
    this.portalService.getShipments().subscribe(); // Initial fetch
    this.portalService.getQuotations().subscribe(); // Initial fetch for quotations
    this.invoices$ = this.portalService.getInvoices();
    this.recommendations$ = this.portalService.getRecommendations();

    this.rfqForm = new FormGroup({
      productName: new FormControl('', [Validators.required]),
      quantity: new FormControl('', [Validators.required]),
      destination: new FormControl('', [Validators.required]),
      specifications: new FormControl('')
    });
  }

  ngOnInit(): void {
    // Initial fetch for recommendations if needed, or just rely on constructor
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  submitRfq() {
    if (this.rfqForm.valid) {
      this.portalService.addQuotation(this.rfqForm.value).subscribe({
        next: () => {
          console.log('RFQ Submitted Successfully!');
          this.rfqForm.reset();
        },
        error: (err) => console.error('Error submitting RFQ:', err)
      });
    }
  }

  getDeliveredCount(): number {
    return this.shipments().filter(s => s.status === 'Delivered').length;
  }

  viewInvoice(invoiceId: string): void {
    this.portalService.getInvoice(invoiceId).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      window.open(url);
    });
  }
}