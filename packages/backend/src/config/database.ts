import knex from 'knex';
import { config } from './index';

export const db = knex({
  client: 'pg',
  connection: config.db,
  pool: { min: 2, max: 10 },
});
