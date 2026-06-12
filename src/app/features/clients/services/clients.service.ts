import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Client, CreateClientRequest } from '../models/client.model';
import { SessionService } from '../../../shared/services/session.service';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private readonly API_URL = 'http://localhost:3000/api/v1';
  private http = inject(HttpClient);
  private sessionService = inject(SessionService);

  private getHeaders(): HttpHeaders {
    const token = this.sessionService.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  getAll(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.API_URL}/clients`, { headers: this.getHeaders() });
  }

  getById(id: string): Observable<Client> {
    return this.http.get<Client>(`${this.API_URL}/clients/${id}`, { headers: this.getHeaders() });
  }

  create(data: CreateClientRequest): Observable<Client> {
    return this.http.post<Client>(`${this.API_URL}/clients`, data, { headers: this.getHeaders() });
  }

  update(id: string, data: Partial<CreateClientRequest>): Observable<Client> {
    return this.http.put<Client>(`${this.API_URL}/clients/${id}`, data, { headers: this.getHeaders() });
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/clients/${id}`, { headers: this.getHeaders() });
  }
}
