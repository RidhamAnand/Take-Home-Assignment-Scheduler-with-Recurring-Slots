export interface Schedule {
  id: number;
  date: string;
  start_time: string;
  end_time: string;
  is_recurring: boolean;
  day_of_week?: number;
  created_at: Date;
  updated_at: Date;
}