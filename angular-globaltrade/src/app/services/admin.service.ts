import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Shipment {
  id: number;
  shipment_number: string;
  destination: string;
  status: string;
  user_name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/admin`;

  getShipments(): Observable<Shipment[]> {
    return this.http.get<Shipment[]>(`${this.apiUrl}/shipments`);
  }

  getQuotations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/quotations`);
  }

  updateQuotationStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/quotations/${id}`, { status });
  }

  updateShipment(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/shipments/${id}`, { status });
  }

  getDashboardData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard`);
  }

  getTradeVolumeByCountry(): Observable<any> {
    return this.http.get(`${this.apiUrl}/reports/trade-volume-by-country`);
  }

  getDemandForecast(): Observable<any> {
    return this.http.get(`${this.apiUrl}/reports/demand-forecast`);
  }

  getFraudDetectionReport(): Observable<any> {
    return this.http.get(`${this.apiUrl}/reports/fraud-detection`);
  }

  getInvoice(shipmentId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/shipments/${shipmentId}/invoice`, { responseType: 'blob' });
  }

  getWeeklyUserRegistrations(): Observable<any> {
    return this.http.get(`${this.apiUrl}/reports/weekly-user-registrations`);
  }

  getRecentOrders(): Observable<any> {
    return this.http.get(`${this.apiUrl}/recent-orders`);
  }

  getUserDistribution(): Observable<any> {
    return this.http.get(`${this.apiUrl}/user-distribution`);
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/users`);
  }

  addShipment(shipmentData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/shipments`, shipmentData);
  }
}
