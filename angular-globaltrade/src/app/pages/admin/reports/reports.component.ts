import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/admin.service';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  private adminService = inject(AdminService);

  ngOnInit(): void {
    this.adminService.getTradeVolumeByCountry().subscribe(data => {
      this.createChart('tradeVolumeChart', 'bar', 'Trade Volume by Country', data);
    });

    this.adminService.getDemandForecast().subscribe(data => {
      this.createChart('demandForecastChart', 'line', 'Demand Forecast', data);
    });

    this.adminService.getFraudDetectionReport().subscribe(data => {
      this.createChart('fraudDetectionChart', 'pie', 'Fraud Detection', data);
    });
  }

  createChart(chartId: string, type: any, label: string, data: any): void {
    new Chart(chartId, {
      type: type,
      data: {
        labels: data.labels,
        datasets: [{
          label: label,
          data: data.values,
          backgroundColor: [
            'rgba(255, 99, 132, 0.2)',
            'rgba(54, 162, 235, 0.2)',
            'rgba(255, 206, 86, 0.2)',
            'rgba(75, 192, 192, 0.2)',
            'rgba(153, 102, 255, 0.2)',
            'rgba(255, 159, 64, 0.2)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)'
          ],
          borderWidth: 1
        }]
      }
    });
  }
}
