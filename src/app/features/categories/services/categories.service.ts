import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, CreateCategoryRequest } from '../models/category.model';
import { SessionService } from '../../../shared/services/session.service';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  private readonly API_URL = 'http://localhost:3000/api/v1';
  private http = inject(HttpClient);
  private sessionService = inject(SessionService);

  private getHeaders(): HttpHeaders {
    const token = this.sessionService.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  getAll(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.API_URL}/categories`, { headers: this.getHeaders() });
  }

  create(data: CreateCategoryRequest): Observable<Category> {
    return this.http.post<Category>(`${this.API_URL}/categories`, data, { headers: this.getHeaders() });
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/categories/${id}`, { headers: this.getHeaders() });
  }
}
