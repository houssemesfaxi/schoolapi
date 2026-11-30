import { DataSourceOptions } from 'typeorm';
import { CoursEtudiant } from '../cours-etudiants/entities/cours-etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';
import { Etudiant } from '../etudiants/entities/etudiant.entity';
import { InitSchema1796045295246 } from './migrations/1796045295246-InitSchema';

export const DEFAULT_DATABASE_PATH = 'data/school.sqlite';

/** Configuration unique, partagée par l'application et la CLI TypeORM. */
export function buildTypeOrmOptions(database: string): DataSourceOptions {
  return {
    type: 'better-sqlite3',
    database,
    entities: [Etudiant, Cours, CoursEtudiant],
    migrations: [InitSchema1796045295246],
    // Le schéma est géré par les migrations, jamais modifié automatiquement.
    synchronize: false,
    // Les migrations en attente sont appliquées au démarrage.
    migrationsRun: true,
  };
}
