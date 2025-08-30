const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Request failed');
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(email: string, password: string) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    this.token = response.token;
    localStorage.setItem('auth_token', response.token);
    return response;
  }

  async register(email: string, password: string, name: string, role: string) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, role }),
    });
    
    this.token = response.token;
    localStorage.setItem('auth_token', response.token);
    return response;
  }

  async oauthLogin(provider: string, providerId: string, email: string, name: string, avatar: string, role: string) {
    const response = await this.request('/auth/oauth', {
      method: 'POST',
      body: JSON.stringify({ provider, providerId, email, name, avatar, role }),
    });
    
    this.token = response.token;
    localStorage.setItem('auth_token', response.token);
    return response;
  }

  async getCurrentUser() {
    return await this.request('/auth/me');
  }

  // Reports
  async createReport(reportData: any) {
    return await this.request('/reports', {
      method: 'POST',
      body: JSON.stringify(reportData),
    });
  }

  async getReports(filters: any = {}) {
    const params = new URLSearchParams(filters);
    return await this.request(`/reports?${params}`);
  }

  async updateReportStatus(reportId: string, status: string, notes?: string) {
    return await this.request(`/reports/${reportId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, notes }),
    });
  }

  async getMyReports() {
    return await this.request('/reports/my-reports');
  }

  async getDashboardStats() {
    return await this.request('/reports/stats');
  }

  logout() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }
}

export const apiService = new ApiService();