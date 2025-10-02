const path = require('path');

module.exports = {
  development: {
    client: 'better-sqlite3',
    connection: {
      filename: path.join(__dirname, 'scheduler.db')
    },
    useNullAsDefault: true,
    migrations: {
      directory: path.join(__dirname, 'dist', 'migrations')
    }
  },
  production: {
    client: 'better-sqlite3',
    connection: {
      filename: path.join(__dirname, 'scheduler.db')
    },
    useNullAsDefault: true,
    migrations: {
      directory: path.join(__dirname, 'dist', 'migrations')
    }
  }
};