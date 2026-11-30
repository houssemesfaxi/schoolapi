import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitSchema1796045295246 implements MigrationInterface {
  name = 'InitSchema1796045295246';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "cours" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "code" varchar(20) NOT NULL, "titre" varchar(150) NOT NULL, "description" text, CONSTRAINT "UQ_f7fc16a1cfaa6bb3e882cd96ec1" UNIQUE ("code"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "etudiant" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "nom" varchar(100) NOT NULL, "prenom" varchar(100) NOT NULL, "email" varchar(255) NOT NULL, CONSTRAINT "UQ_38adaa770bbec9142fd6f5bd055" UNIQUE ("email"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "cours_etudiant" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "date" date NOT NULL, "etudiantId" integer NOT NULL, "coursId" integer NOT NULL, CONSTRAINT "UQ_cours_etudiant" UNIQUE ("etudiantId", "coursId"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "temporary_cours_etudiant" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "date" date NOT NULL, "etudiantId" integer NOT NULL, "coursId" integer NOT NULL, CONSTRAINT "UQ_cours_etudiant" UNIQUE ("etudiantId", "coursId"), CONSTRAINT "FK_4330bb9a238ecc982c8a52994a5" FOREIGN KEY ("etudiantId") REFERENCES "etudiant" ("id") ON DELETE CASCADE ON UPDATE NO ACTION, CONSTRAINT "FK_8daf087d019ec186fad69d0d503" FOREIGN KEY ("coursId") REFERENCES "cours" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`,
    );
    await queryRunner.query(
      `INSERT INTO "temporary_cours_etudiant"("id", "date", "etudiantId", "coursId") SELECT "id", "date", "etudiantId", "coursId" FROM "cours_etudiant"`,
    );
    await queryRunner.query(`DROP TABLE "cours_etudiant"`);
    await queryRunner.query(
      `ALTER TABLE "temporary_cours_etudiant" RENAME TO "cours_etudiant"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "cours_etudiant" RENAME TO "temporary_cours_etudiant"`,
    );
    await queryRunner.query(
      `CREATE TABLE "cours_etudiant" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "date" date NOT NULL, "etudiantId" integer NOT NULL, "coursId" integer NOT NULL, CONSTRAINT "UQ_cours_etudiant" UNIQUE ("etudiantId", "coursId"))`,
    );
    await queryRunner.query(
      `INSERT INTO "cours_etudiant"("id", "date", "etudiantId", "coursId") SELECT "id", "date", "etudiantId", "coursId" FROM "temporary_cours_etudiant"`,
    );
    await queryRunner.query(`DROP TABLE "temporary_cours_etudiant"`);
    await queryRunner.query(`DROP TABLE "cours_etudiant"`);
    await queryRunner.query(`DROP TABLE "etudiant"`);
    await queryRunner.query(`DROP TABLE "cours"`);
  }
}
