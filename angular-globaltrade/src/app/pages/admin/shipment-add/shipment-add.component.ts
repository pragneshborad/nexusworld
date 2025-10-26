import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-shipment-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './shipment-add.component.html',
})
export class ShipmentAddComponent implements OnInit {
  private adminService = inject(AdminService);
  private router = inject(Router);

  public users$: Observable<any[]>;
  public shipmentForm: FormGroup;

  ngOnInit(): void {
    this.users$ = this.adminService.getUsers();
    this.shipmentForm = new FormGroup({
      user_id: new FormControl('', Validators.required),
      destination: new FormControl('', Validators.required),
      status: new FormControl('Shipment Created', Validators.required),
    });
  }

  onSubmit(): void {
    if (this.shipmentForm.valid) {
      this.adminService.addShipment(this.shipmentForm.value).subscribe({
        next: () => {
          this.router.navigate(['/admin/shipments']);
        },
        error: (err) => console.error('Error creating shipment:', err),
      });
    }
  }
}
