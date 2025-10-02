import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Clean existing data
  await knex('schedule_exceptions').del();
  await knex('one_time_schedules').del();
  await knex('recurring_schedules').del();

  // Insert sample recurring schedules
  await knex('recurring_schedules').insert([
    {
      day_of_week: 1, // Monday
      start_time: '09:00',
      end_time: '10:00'
    },
    {
      day_of_week: 1, // Monday
      start_time: '14:00',
      end_time: '15:00'
    },
    {
      day_of_week: 3, // Wednesday
      start_time: '11:00',
      end_time: '12:00'
    },
    {
      day_of_week: 5, // Friday
      start_time: '16:00',
      end_time: '17:00'
    }
  ]);

  // Insert sample one-time schedules
  await knex('one_time_schedules').insert([
    {
      schedule_date: '2025-09-10', // Specific date
      start_time: '13:00',
      end_time: '14:00'
    }
  ]);
}