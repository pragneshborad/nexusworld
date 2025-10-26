import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService, Shipment } from '../../../services/admin.service';
import { Observable, BehaviorSubject } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-shipment-management',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './shipment-management.component.html',
  styleUrls: ['./shipment-management.component.css']
})
export class ShipmentManagementComponent implements OnInit {
  adminService = inject(AdminService);
  shipments$: Observable<Shipment[]> | undefined;
  private refresh$ = new BehaviorSubject<void>(undefined);

  ngOnInit(): void {
    this.shipments$ = this.refresh$.pipe(
      switchMap(() => this.adminService.getShipments())
    );
  }

    updateStatus(id: number, status: string): void {
      this.adminService.updateShipment(id, status).subscribe(() => {
        this.refresh$.next();
      });
    }

  

    generateInvoice(shipmentId: number): void {

      this.adminService.getInvoice(shipmentId).subscribe(blob => {

        const url = window.URL.createObjectURL(blob);

        window.open(url);

      });

    }

  }

  