export type CategoryLevel = 'bajo' | 'medio' | 'alto';

export interface Category {
  _id?: string;
  name: string;
  description: string;
  level: CategoryLevel;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCategoryRequest {
  name: string;
  description: string;
  level: CategoryLevel;
}
