import type { Knex } from 'knex';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'better-sqlite3',
    connection: {
      filename: path.join(__dirname, '..', 'scheduler.db')
    },
    useNullAsDefault: true,
    migrations: {
      directory: path.join(__dirname, '..', 'dist', 'migrations'),
      extension: 'js'
    }
  },
  production: {
    client: 'better-sqlite3',
    connection: {
      filename: path.join(__dirname, '..', 'scheduler.db')
    },
    useNullAsDefault: true,
    migrations: {
      directory: path.join(__dirname, '..', 'dist', 'migrations'),
      extension: 'js'
    }
  }
};

export default config;