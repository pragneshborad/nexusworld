import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { ShipmentsComponent } from '../shipments/shipments.component';
import { ReportsComponent } from '../reports/reports.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, ShipmentsComponent, ReportsComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  adminService = inject(AdminService);
  router = inject(Router);

  dashboardData = signal<any>(null);
  recentOrders = signal<any[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading.set(true);
    this.error.set(null);

    this.adminService.getDashboardData().subscribe({
      next: (data) => {
        this.dashboardData.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load dashboard data. Please make sure you are logged in as an admin.');
        this.loading.set(false);
        console.error('Dashboard error:', err);
      }
    });

    // Load recent orders - don't show error if it fails
    this.adminService.getRecentOrders().subscribe({
      next: (orders) => {
        this.recentOrders.set(orders || []);
      },
      error: (err) => {
        console.error('Recent orders error:', err);
        this.recentOrders.set([]);
      }
    });
  }

  navigateTo(route: string): void {
    this.router.navigate(['/admin/' + route]);
  }

  refreshData(): void {
    this.loadDashboardData();
  }

  exportData(): void {
    // Implement export functionality
    console.log('Exporting data...');
    alert('Export functionality will be implemented');
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'pending': 'bg-yellow-100 text-yellow-800',
      'in_transit': 'bg-blue-100 text-blue-800',
      'delivered': 'bg-green-100 text-green-800',
      'processing': 'bg-purple-100 text-purple-800',
      'completed': 'bg-green-100 text-green-800',
      'cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }
}