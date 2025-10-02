import { Schedule, CreateScheduleRequest, UpdateScheduleRequest } from './types';

const API_BASE_URL = (import.meta.env.VITE_API_URL as string) || 'http://localhost:3001';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}/api${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);
    const data: ApiResponse<T> = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'API request failed');
    }

    return data.data as T;
  }

  async getSchedules(startDate: string, endDate: string): Promise<Schedule[]> {
    return this.request<Schedule[]>(
      `/schedules?start_date=${startDate}&end_date=${endDate}`
    );
  }

  async createSchedule(schedule: CreateScheduleRequest): Promise<Schedule> {
    return this.request<Schedule>('/schedules', {
      method: 'POST',
      body: JSON.stringify(schedule),
    });
  }

  async updateSchedule(id: number, updates: UpdateScheduleRequest): Promise<Schedule> {
    return this.request<Schedule>(`/schedules/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteSchedule(id: number): Promise<void> {
    await this.request(`/schedules/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();