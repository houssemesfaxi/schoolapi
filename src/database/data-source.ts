import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';
import { buildTypeOrmOptions, DEFAULT_DATABASE_PATH } from './typeorm.config';

// Utilisé uniquement par la CLI TypeORM (hors du contexte NestJS).
if (existsSync('.env')) process.loadEnvFile('.env');

export default new DataSource({
  ...buildTypeOrmOptions(process.env.DATABASE_PATH ?? DEFAULT_DATABASE_PATH),
  migrationsRun: false,
});
