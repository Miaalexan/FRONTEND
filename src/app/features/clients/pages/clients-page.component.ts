import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientsService } from '../services/clients.service';
import { SessionService } from '../../../shared/services/session.service';
import { Client, CreateClientRequest } from '../models/client.model';

@Component({
  selector: 'app-clients-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clients-page.component.html',
  styleUrl: './clients-page.component.css'
})
export class ClientsPageComponent implements OnInit {

  clients = signal<Client[]>([]);
  showForm = false;
  errorMessage = '';
  loading = false;

  newName = '';
  newEmail = '';
  newPhone = '';
  newAddress = '';

  private clientsService = inject(ClientsService);
  private sessionService = inject(SessionService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientsService.getAll().subscribe({
      next: (data) => this.clients.set(data),
      error: (err) => {
        if (err.status === 401) this.router.navigate(['/login']);
      }
    });
  }

  createClient(): void {
    if (!this.newName || !this.newEmail || !this.newPhone || !this.newAddress) {
      this.errorMessage = 'Completa todos los campos.';
      return;
    }
    this.loading = true;
    const body: CreateClientRequest = {
      name: this.newName,
      email: this.newEmail,
      phone: this.newPhone,
      address: this.newAddress
    };
    this.clientsService.create(body).subscribe({
      next: () => {
        this.loading = false;
        this.showForm = false;
        this.newName = this.newEmail = this.newPhone = this.newAddress = '';
        this.errorMessage = '';
        this.loadClients();
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Error al crear cliente.';
      }
    });
  }

  deleteClient(id: string): void {
    if (!confirm('¿Eliminar este cliente?')) return;
    this.clientsService.delete(id).subscribe({
      next: () => this.loadClients()
    });
  }

  logout(): void {
    this.sessionService.removeToken();
    this.router.navigate(['/login']);
  }
}
