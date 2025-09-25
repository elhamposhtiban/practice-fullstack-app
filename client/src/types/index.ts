// Shared TypeScript interfaces for the User Management App

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  city: string;
}

export interface UserFormData {
  name: string;
  email: string;
  age: string;
  city: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
