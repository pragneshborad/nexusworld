import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/admin.service';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'app-quotation-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quotation-management.component.html',
  styleUrls: ['./quotation-management.component.css']
})
export class QuotationManagementComponent implements OnInit {
  private adminService = inject(AdminService);
  public quotations = signal<any[]>([]);

  ngOnInit(): void {
    this.adminService.getQuotations().pipe(
      tap(data => this.quotations.set(data))
    ).subscribe();
  }

  updateStatus(quotationId: number, status: string) {
    this.adminService.updateQuotationStatus(quotationId, status).subscribe({
      next: () => {
        this.quotations.update(currentQuotations => 
          currentQuotations.map(q => 
            q.id === quotationId ? { ...q, status: status } : q
          )
        );
      },
      error: (err) => console.error('Error updating status:', err)
    });
  }
}
