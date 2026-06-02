
export interface User {
  username: string;
  password?: string;
  role?: 'USER' | 'ADMIN';
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
}

export interface CurrentUser {
  username: string;
  role: string;
}

export interface HomeContent {
  id?: number;
  title: string;
  description: string;
  imageUrl: string;
  type: string;
}

export interface AboutUs {
  id?: number;
  mission: string;
  vision: string;
  journey: string;
  videoUrl?: string;
}

export interface CompanyLocation {
  id?: number;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export interface JobApplication {
  id?: number;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  resumeUrl: string;
}

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price?: number;
  imageUrl: string;
  category: string;
}

export interface NewsUpdate {
  id: number;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  date: string;
  author: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}
