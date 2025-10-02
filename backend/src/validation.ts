import { z } from 'zod';

export const createScheduleSchema = z.object({
  date: z.string(),
  start_time: z.string(),
  end_time: z.string(),
  is_recurring: z.boolean().default(true)
});

export const updateScheduleSchema = z.object({
  start_time: z.string().optional(),
  end_time: z.string().optional()
});

export type CreateScheduleRequest = z.infer<typeof createScheduleSchema>;
export type UpdateScheduleRequest = z.infer<typeof updateScheduleSchema>;