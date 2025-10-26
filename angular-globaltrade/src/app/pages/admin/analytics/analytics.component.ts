import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/admin.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.css']
})
export class AnalyticsComponent implements OnInit {
  adminService = inject(AdminService);
  fraudTransactions: any[] = [];

  ngOnInit(): void {
    this.adminService.getTradeVolumeByCountry().subscribe(data => {
      this.createTradeVolumeChart(data);
    });

    this.adminService.getDemandForecast().subscribe(data => {
      this.createDemandForecastChart(data);
    });

    this.adminService.getFraudDetectionReport().subscribe(data => {
      this.fraudTransactions = data;
    });
  }

  createTradeVolumeChart(data: any): void {
    const labels = data.map((item: any) => item.destination);
    const values = data.map((item: any) => item.volume);

    new Chart('tradeVolumeChart', {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Trade Volume by Country',
          data: values,
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }

  createDemandForecastChart(data: any): void {
    const labels = Array.from({ length: 12 }, (_, i) => `Month ${i + 1}`);

    new Chart('demandForecastChart', {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Demand Forecast',
          data: data.forecast,
          fill: false,
          borderColor: 'rgb(75, 192, 192)',
          tension: 0.1
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
}