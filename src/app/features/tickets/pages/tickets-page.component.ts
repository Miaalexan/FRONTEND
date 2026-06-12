import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketsService } from '../services/tickets.service';
import { SessionService } from '../../../shared/services/session.service';
import { Ticket, CreateTicketRequest, TicketPriority } from '../models/ticket.model';

@Component({
  selector: 'app-tickets-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tickets-page.component.html',
  styleUrl: './tickets-page.component.css'
})
export class TicketsPageComponent implements OnInit {

  tickets = signal<Ticket[]>([]);
  showForm = false;
  errorMessage = '';
  loading = false;

  // Nuevo ticket
  newTitle = '';
  newDescription = '';
  newPriority: TicketPriority = 'media';

  private ticketsService = inject(TicketsService);
  private sessionService = inject(SessionService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.ticketsService.getAll().subscribe({
      next: (data) => this.tickets.set(data),
      error: (err) => {
        if (err.status === 401) this.router.navigate(['/login']);
      }
    });
  }

  createTicket(): void {
    if (!this.newTitle || !this.newDescription) {
      this.errorMessage = 'Completa título y descripción.';
      return;
    }
    this.loading = true;
    const body: CreateTicketRequest = {
      title: this.newTitle,
      description: this.newDescription,
      priority: this.newPriority
    };
    this.ticketsService.create(body).subscribe({
      next: () => {
        this.loading = false;
        this.showForm = false;
        this.newTitle = '';
        this.newDescription = '';
        this.newPriority = 'media';
        this.errorMessage = '';
        this.loadTickets();
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Error al crear ticket.';
      }
    });
  }

  deleteTicket(id: string): void {
    if (!confirm('¿Eliminar este ticket?')) return;
    this.ticketsService.delete(id).subscribe({
      next: () => this.loadTickets()
    });
  }

  logout(): void {
    this.sessionService.removeToken();
    this.router.navigate(['/login']);
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority}`;
  }

  getStatusClass(status: string): string {
    return `status-${status.replace('_', '-')}`;
  }
}
