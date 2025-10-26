import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService, Shipment } from '../../../services/admin.service';

@Component({
  selector: 'app-shipments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shipments.component.html',
  styleUrls: ['./shipments.component.css']
})
export class ShipmentsComponent implements OnInit {
  private adminService = inject(AdminService);
  shipments: Shipment[] = [];

  ngOnInit(): void {
    this.loadShipments();
  }

  loadShipments(): void {
    this.adminService.getShipments().subscribe(data => {
      this.shipments = data;
    });
  }

  updateStatus(id: number, event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const status = selectElement.value;
    this.adminService.updateShipment(id, status).subscribe(() => {
      this.loadShipments();
    });
  }

  downloadInvoice(shipmentId: number): void {
    this.adminService.getInvoice(shipmentId).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${shipmentId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    });
  }
}
