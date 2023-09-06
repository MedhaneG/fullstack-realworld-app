import { config } from './src/config';
export default {
  development: { client: 'pg', connection: config.db, migrations: { directory: './migrations' }, seeds: { directory: './seeds' } },
  test: { client: 'pg', connection: { ...config.db, database: 'realworld_test' }, migrations: { directory: './migrations' } },
  production: { client: 'pg', connection: process.env.DATABASE_URL, migrations: { directory: './migrations' }, pool: { min: 2, max: 10 } },
};
