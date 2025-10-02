import knex from 'knex';
import path from 'path';

const environment = process.env.NODE_ENV || 'development';

// Use the CommonJS knexfile.js from the root
const knexConfig = require(path.join(__dirname, '..', 'knexfile.js'));

const db = knex(knexConfig[environment]);

export default db;