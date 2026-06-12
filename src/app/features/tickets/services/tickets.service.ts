import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket, CreateTicketRequest, UpdateTicketRequest } from '../models/ticket.model';
import { SessionService } from '../../../shared/services/session.service';

@Injectable({
  providedIn: 'root'
})
export class TicketsService {

  private readonly API_URL = 'http://localhost:3000/api/v1';
  private http = inject(HttpClient);
  private sessionService = inject(SessionService);

  private getHeaders(): HttpHeaders {
    const token = this.sessionService.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  getAll(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.API_URL}/tickets`, { headers: this.getHeaders() });
  }

  getMyTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.API_URL}/tickets/my-tickets`, { headers: this.getHeaders() });
  }

  getById(id: string): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.API_URL}/tickets/${id}`, { headers: this.getHeaders() });
  }

  create(data: CreateTicketRequest): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.API_URL}/tickets`, data, { headers: this.getHeaders() });
  }

  update(id: string, data: UpdateTicketRequest): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.API_URL}/tickets/${id}`, data, { headers: this.getHeaders() });
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/tickets/${id}`, { headers: this.getHeaders() });
  }
}
