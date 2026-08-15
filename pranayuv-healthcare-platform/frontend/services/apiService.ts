import { Product, NewsUpdate, User, HomeContent, AboutUs, CompanyLocation, JobApplication, ContactMessage, AuthResponse, CurrentUser } from '../types';

const BASE_URL = '/api';

const secureFetch = async (url: string, options: RequestInit = {}) => {
  const isMultipart = options.body instanceof FormData;

  let token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

  const headers: HeadersInit = {
    ...options.headers,
  };

  if (token) {
    (headers as any)['Authorization'] = `Bearer ${token}`;
  }

  if (!isMultipart) {
    (headers as any)['Content-Type'] = 'application/json';
  }

  const requestOptions: RequestInit = { ...options, headers };

  let response = await fetch(url, requestOptions);

  // If access token expired (401) try refresh once
  if (response.status === 401) {
    const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null;
    if (refreshToken) {
      try {
        const refreshResp = await fetch(`${BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });
        const refreshJson = await refreshResp.json().catch(() => ({}));
        if (refreshResp.ok && refreshJson.accessToken) {
          // update token and retry original request once
          token = refreshJson.accessToken;
          if (token) {
            localStorage.setItem('accessToken', token);
            (headers as any)['Authorization'] = `Bearer ${token}`;
            const retryOptions: RequestInit = { ...options, headers };
            response = await fetch(url, retryOptions);
          }
        } else {
          // refresh failed — clear tokens
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
        }
      } catch (e) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    }
  }

  return response;
};

export const apiService = {
  // Auth API
  async login(user: User): Promise<AuthResponse> {
    // Use plain fetch (not secureFetch) — login must NOT send a stale Authorization header
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    const json = await response.json();
    if (!response.ok) throw new Error(json?.message || 'Login failed');
    // Clear any stale tokens before storing new ones
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    if (json.accessToken) localStorage.setItem('accessToken', json.accessToken);
    if (json.refreshToken) localStorage.setItem('refreshToken', json.refreshToken);
    return json as AuthResponse;
  },

  // Added register method to fix "Property 'register' does not exist" error in AuthModal.tsx
  async register(user: User): Promise<{ message: string }> {
    const response = await secureFetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      body: JSON.stringify(user),
    });
    const json = await response.json();
    if (!response.ok) throw new Error(json?.message || 'Register failed');
    return json;
  },

  async logout(): Promise<void> {
    // Token-based logout: remove tokens client-side. Server-side invalidation not implemented.
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  async getCurrentUser(): Promise<CurrentUser> {
    const response = await secureFetch(`${BASE_URL}/auth/me`);
    const json = await response.json();
    if (!response.ok) throw new Error(json?.message || 'Not authenticated');
    return json as CurrentUser;
  },

  // Home Content API
  async getHomeByType(type: string): Promise<HomeContent[]> {
    const response = await secureFetch(`${BASE_URL}/home/type/${type}`);
    if (!response.ok) return [];
    return await response.json();
  },

  async addHomeContent(content: HomeContent): Promise<any> {
    const response = await secureFetch(`${BASE_URL}/home`, {
      method: 'POST',
      body: JSON.stringify(content),
    });
    return response.ok ? await response.json() : await response.text();
  },

  // Product API
  async getProducts(): Promise<Product[]> {
    const response = await secureFetch(`${BASE_URL}/products`);
    return await response.json();
  },

  async getProductById(id: number): Promise<Product> {
    const response = await secureFetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Product not found');
    return await response.json();
  },

  async addProduct(product: Partial<Product>): Promise<any> {
    const response = await secureFetch(`${BASE_URL}/products`, {
      method: 'POST',
      body: JSON.stringify(product),
    });
    return response.ok ? await response.json() : await response.text();
  },

  async updateProduct(id: number, product: Partial<Product>): Promise<any> {
    const response = await secureFetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error(`Failed to update product: ${response.status}`);
    return response.json();
  },

  async deleteProduct(id: number): Promise<any> {
    const response = await secureFetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error(`Failed to delete product: ${response.status}`);
    return response.json();
  },

  // About API
  async getAbout(): Promise<AboutUs[]> {
    const response = await secureFetch(`${BASE_URL}/about`);
    return await response.json();
  },

  async updateAboutAdmin(formData: FormData, id?: number): Promise<any> {
    const url = id ? `${BASE_URL}/about/${id}` : `${BASE_URL}/about`;
    const response = await secureFetch(url, {
      method: id ? 'PUT' : 'POST',
      body: formData,
    });
    return await response.json();
  },

  async getLocations(): Promise<CompanyLocation[]> {
    const response = await secureFetch(`${BASE_URL}/about/locations`);
    return await response.json();
  },

  // Career API
  async applyJob(formData: FormData): Promise<any> {
    const response = await secureFetch(`${BASE_URL}/career/apply`, {
      method: 'POST',
      body: formData,
    });
    return response.ok ? await response.json() : await response.text();
  },

  async getAllApplications(): Promise<JobApplication[]> {
    const response = await secureFetch(`${BASE_URL}/career`);
    return await response.json();
  },

  // Contact API
  async submitContact(contact: ContactMessage): Promise<string> {
    const response = await secureFetch(`${BASE_URL}/contact`, {
      method: 'POST',
      body: JSON.stringify(contact),
    });
    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      throw new Error(`Server error ${response.status}: ${errorText}`);
    }
    const json = await response.json();
    return json?.message || '';
  },

  async getAllContacts(): Promise<ContactMessage[]> {
    const response = await secureFetch(`${BASE_URL}/contact`);
    if (!response.ok) return [];
    return await response.json();
  },

  // Mock for News (if no specific controller provided yet)
  async getNewsUpdates(): Promise<NewsUpdate[]> {
    return [
      { id: 1, title: "AI Revolution", summary: "How we use ML for health.", content: "", imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800", date: "Oct 20, 2023", author: "Admin" }
    ];
  }
};