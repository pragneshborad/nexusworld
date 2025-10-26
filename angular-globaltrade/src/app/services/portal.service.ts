import { Injectable, inject, signal, effect } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { io, Socket } from 'socket.io-client';
import { AuthService } from './auth.service';
import { jwtDecode } from 'jwt-decode';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PortalService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = `${environment.apiUrl}/portal`;

  // Socket.IO state
  private socket: Socket | undefined;

  // Reactive state for data using Signals
  private shipmentsState = signal<any[]>([]);
  public shipments = this.shipmentsState.asReadonly();

  private quotationsState = signal<any[]>([]);
  public quotations = this.quotationsState.asReadonly();

  constructor() {
    // Effect that reacts to login/logout changes
    effect(() => {
      if (this.authService.isLoggedIn()) {
        this.connectAndListen();
      } else {
        this.disconnect();
      }
    });
  }

  // Fetch initial data
  getShipments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/shipments`).pipe(
      tap(data => this.shipmentsState.set(data))
    );
  }

  getInvoices(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/invoices`);
  }

  getInvoice(invoiceId: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/invoices/${invoiceId}`, { responseType: 'blob' });
  }

  getQuotations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/quotations`).pipe(
      tap(data => this.quotationsState.set(data))
    );
  }

  addQuotation(quotationData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/quotations`, quotationData).pipe(
      tap(newQuotation => {
        this.quotationsState.update(currentQuotations => [newQuotation, ...currentQuotations]);
      })
    );
  }

  getRecommendations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/recommendations`);
  }

  private connectAndListen(): void {
    if (this.socket) return; // Already connected

    this.socket = io(environment.socketUrl || 'http://localhost:3001');

    this.socket.on('connect', () => {
      console.log('Socket connected!', this.socket?.id);
      // Authenticate the socket connection
      const token = this.authService.getToken();
      if (token) {
        const decoded: { userId: number } = jwtDecode(token);
        this.socket?.emit('authenticate', decoded.userId);
      }
    });

    // Listen for real-time updates
    this.socket.on('shipmentUpdated', (update: any) => {
      console.log('Received shipment update:', update);
      this.shipmentsState.update(currentShipments => 
        currentShipments.map(shipment => 
          shipment.id === update.id ? update : shipment
        )
      );
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected!');
    });
  }

  private disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = undefined;
    }
  }
}