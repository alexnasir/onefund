const path = require('path');
const knex = require('knex');
const env = require('../config/env');
const logger = require('../logger');

const db = knex({
  client: 'pg',
  connection: {
    host: env.db.host,
    port: env.db.port,
    database: env.db.name,
    user: env.db.user,
    password: env.db.password,
    // SSL required for Supabase and other cloud PostgreSQL providers
    ssl: env.db.ssl ? { rejectUnauthorized: false } : false,
  },
  pool: {
    min: env.db.poolMin,
    max: env.db.poolMax,
  },
  migrations: {
    directory: path.join(__dirname, 'migrations'),
    tableName: 'knex_migrations',
  },
  seeds: {
    directory: path.join(__dirname, 'seeds'),
  },
  debug: env.isDev,
});

db.raw('SELECT 1')
  .then(() => logger.info('Database connected successfully'))
  .catch((err) => logger.error('Database connection failed', { error: err.message }));

module.exports = db;
