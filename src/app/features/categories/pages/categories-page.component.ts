import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CategoriesService } from '../services/categories.service';
import { SessionService } from '../../../shared/services/session.service';
import { Category, CreateCategoryRequest, CategoryLevel } from '../models/category.model';

@Component({
  selector: 'app-categories-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categories-page.component.html',
  styleUrl: './categories-page.component.css'
})
export class CategoriesPageComponent implements OnInit {

  categories = signal<Category[]>([]);
  showForm = false;
  errorMessage = '';
  loading = false;

  newName = '';
  newDescription = '';
  newLevel: CategoryLevel = 'medio';

  private categoriesService = inject(CategoriesService);
  private sessionService = inject(SessionService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoriesService.getAll().subscribe({
      next: (data) => this.categories.set(data),
      error: (err) => {
        if (err.status === 401) this.router.navigate(['/login']);
      }
    });
  }

  createCategory(): void {
    if (!this.newName || !this.newDescription) {
      this.errorMessage = 'Completa nombre y descripción.';
      return;
    }
    this.loading = true;
    const body: CreateCategoryRequest = {
      name: this.newName,
      description: this.newDescription,
      level: this.newLevel
    };
    this.categoriesService.create(body).subscribe({
      next: () => {
        this.loading = false;
        this.showForm = false;
        this.newName = this.newDescription = '';
        this.newLevel = 'medio';
        this.errorMessage = '';
        this.loadCategories();
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Error al crear categoría.';
      }
    });
  }

  deleteCategory(id: string): void {
    if (!confirm('¿Eliminar esta categoría?')) return;
    this.categoriesService.delete(id).subscribe({
      next: () => this.loadCategories()
    });
  }

  getLevelClass(level: string): string {
    return `level-${level}`;
  }

  logout(): void {
    this.sessionService.removeToken();
    this.router.navigate(['/login']);
  }
}
