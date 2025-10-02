import db from '../database';
import { Schedule } from '../types';
import { CreateScheduleRequest, UpdateScheduleRequest } from '../validation';

export class ScheduleService {
  
  async createSchedule(scheduleData: CreateScheduleRequest): Promise<Schedule> {
    const { date, start_time, end_time, is_recurring } = scheduleData;
    
    // Check if there are already 2 slots for this date
    const existingSlots = await db('schedules').where('date', date);
    if (existingSlots.length >= 2) {
      throw new Error('Maximum 2 slots allowed per day');
    }
    
    const dayOfWeek = is_recurring ? new Date(date).getDay() : null;
    
    const [schedule] = await db('schedules')
      .insert({
        date,
        start_time,
        end_time,
        is_recurring,
        day_of_week: dayOfWeek
      })
      .returning('*');
    
    return schedule;
  }
  
  async updateSchedule(id: number, updateData: UpdateScheduleRequest): Promise<Schedule> {
    const [schedule] = await db('schedules')
      .where('id', id)
      .update(updateData)
      .returning('*');
    
    if (!schedule) {
      throw new Error('Schedule not found');
    }
    
    return schedule;
  }
  
  async deleteSchedule(id: number): Promise<void> {
    const deleted = await db('schedules').where('id', id).del();
    if (!deleted) {
      throw new Error('Schedule not found');
    }
  }
  
  async getSchedulesForDateRange(startDate: string, endDate: string): Promise<Schedule[]> {
    // Get schedules within the date range
    const directSchedules = await db('schedules')
      .where('date', '>=', startDate)
      .where('date', '<=', endDate)
      .orderBy('date')
      .orderBy('start_time');
    
    // Get ALL recurring schedules (regardless of their original date)
    // The frontend will use day_of_week to display them on matching days
    const recurringSchedules = await db('schedules')
      .where('is_recurring', true)
      .orderBy('start_time');
    
    // Combine both, removing duplicates (recurring schedules already in date range)
    const allSchedules = [...directSchedules];
    const directIds = new Set(directSchedules.map(s => s.id));
    
    recurringSchedules.forEach(rs => {
      if (!directIds.has(rs.id)) {
        allSchedules.push(rs);
      }
    });
    
    return allSchedules;
  }
}