import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Simple schedules table
  await knex.schema.createTable('schedules', (table) => {
    table.increments('id').primary();
    table.date('date').notNullable();
    table.string('start_time').notNullable();
    table.string('end_time').notNullable();
    table.boolean('is_recurring').defaultTo(true);
    table.integer('day_of_week').nullable(); // 0 = Sunday, 1 = Monday, etc.
    table.timestamps(true, true);
    
    table.index(['date']);
    table.index(['day_of_week']);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('schedules');
}