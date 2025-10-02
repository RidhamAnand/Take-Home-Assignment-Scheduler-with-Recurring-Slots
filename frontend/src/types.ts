export interface Schedule {
  id: number;
  date: string;
  start_time: string;
  end_time: string;
  is_recurring: boolean;
  day_of_week?: number;
  created_at: string;
  updated_at: string;
}

export interface CreateScheduleRequest {
  date: string;
  start_time: string;
  end_time: string;
  is_recurring: boolean;
}

export interface UpdateScheduleRequest {
  start_time?: string;
  end_time?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}