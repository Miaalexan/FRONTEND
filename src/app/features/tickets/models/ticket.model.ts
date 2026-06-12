export type TicketStatus = 'abierto' | 'en_progreso' | 'cerrado';
export type TicketPriority = 'baja' | 'media' | 'alta';

export interface Ticket {
  _id?: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdBy: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTicketRequest {
  title: string;
  description: string;
  priority: TicketPriority;
}

export interface UpdateTicketRequest {
  status?: TicketStatus;
  priority?: TicketPriority;
}
