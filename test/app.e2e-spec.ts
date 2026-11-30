import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { setupApp } from '../src/app.setup';

describe('School API (e2e)', () => {
  let app: INestApplication<App>;
  const http = () => request(app.getHttpServer());

  beforeAll(async () => {
    // Base en mémoire : les tests ne touchent jamais aux vraies données.
    process.env.DATABASE_PATH = ':memory:';
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    setupApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  const etudiant = {
    nom: 'Ben Ali',
    prenom: 'Amira',
    email: 'amira@example.com',
  };
  let etudiantId: number;
  let coursId: number;
  let autreCoursId: number;
  let inscriptionId: number;

  describe('Etudiants', () => {
    it('crée un étudiant', async () => {
      const res = await http()
        .post('/api/etudiants')
        .send(etudiant)
        .expect(201);
      expect(res.body).toMatchObject(etudiant);
      etudiantId = res.body.id;
    });

    it('refuse un email déjà utilisé, même en majuscules (409)', async () => {
      await http()
        .post('/api/etudiants')
        .send({ ...etudiant, email: 'AMIRA@example.com' })
        .expect(409);
    });

    it.each([
      {},
      { ...etudiant, email: 'invalide' },
      { ...etudiant, nom: '   ' },
      { ...etudiant, inconnu: true },
    ])('refuse des données invalides (400) : %j', async (body) => {
      await http().post('/api/etudiants').send(body).expect(400);
    });

    it('liste, consulte et modifie', async () => {
      const list = await http().get('/api/etudiants').expect(200);
      expect(list.body).toHaveLength(1);
      await http().get(`/api/etudiants/${etudiantId}`).expect(200);
      const res = await http()
        .patch(`/api/etudiants/${etudiantId}`)
        .send({ prenom: 'Salma' })
        .expect(200);
      expect(res.body).toMatchObject({ prenom: 'Salma', nom: etudiant.nom });
    });

    it('gère les erreurs 400 et 404', async () => {
      await http().get('/api/etudiants/abc').expect(400);
      await http().get('/api/etudiants/999').expect(404);
      await http().patch('/api/etudiants/999').send({}).expect(404);
      await http().delete('/api/etudiants/999').expect(404);
      await http()
        .patch(`/api/etudiants/${etudiantId}`)
        .send({ nom: null })
        .expect(400);
    });
  });

  describe('Cours', () => {
    it('crée, liste, consulte et modifie', async () => {
      const a = await http()
        .post('/api/cours')
        .send({ code: 'inf101', titre: 'Bases de données' })
        .expect(201);
      expect(a.body).toMatchObject({ code: 'INF101', description: null });
      coursId = a.body.id;

      const b = await http()
        .post('/api/cours')
        .send({ code: 'INF102', titre: 'Réseaux' })
        .expect(201);
      autreCoursId = b.body.id;

      const list = await http().get('/api/cours').expect(200);
      expect(list.body).toHaveLength(2);
      await http().get(`/api/cours/${coursId}`).expect(200);

      const res = await http()
        .patch(`/api/cours/${coursId}`)
        .send({ description: 'SQL' })
        .expect(200);
      expect(res.body.description).toBe('SQL');
    });

    it('refuse un code déjà utilisé (409)', async () => {
      await http()
        .patch(`/api/cours/${autreCoursId}`)
        .send({ code: 'INF101' })
        .expect(409);
    });
  });

  describe('Cours-Etudiants', () => {
    const date = '2026-11-30';

    it('inscrit un étudiant à un cours', async () => {
      const res = await http()
        .post('/api/cours-etudiants')
        .send({ etudiantId, coursId, date })
        .expect(201);
      expect(res.body).toMatchObject({
        date,
        etudiant: { id: etudiantId },
        cours: { id: coursId },
      });
      inscriptionId = res.body.id;
    });

    it('refuse un doublon, une référence absente ou une date fausse', async () => {
      const post = (body: object) =>
        http().post('/api/cours-etudiants').send(body);
      await post({ etudiantId, coursId, date }).expect(409);
      await post({ etudiantId: 999, coursId, date }).expect(404);
      await post({ etudiantId, coursId: 999, date }).expect(404);
      await post({ etudiantId, coursId, date: '2026-02-30' }).expect(400);
      await post({ etudiantId, coursId, date: '30/11/2026' }).expect(400);
    });

    it('liste, consulte et change de cours', async () => {
      const list = await http().get('/api/cours-etudiants').expect(200);
      expect(list.body).toHaveLength(1);
      await http().get(`/api/cours-etudiants/${inscriptionId}`).expect(200);

      const res = await http()
        .patch(`/api/cours-etudiants/${inscriptionId}`)
        .send({ coursId: autreCoursId })
        .expect(200);
      expect(res.body).toMatchObject({
        coursId: autreCoursId,
        cours: { id: autreCoursId },
        date,
      });
    });

    it("expose les inscriptions depuis l'étudiant", async () => {
      const res = await http().get(`/api/etudiants/${etudiantId}`).expect(200);
      expect(res.body.coursEtudiants[0].cours.id).toBe(autreCoursId);
    });

    it('supprime une inscription', async () => {
      await http().delete(`/api/cours-etudiants/${inscriptionId}`).expect(204);
      await http().get(`/api/cours-etudiants/${inscriptionId}`).expect(404);
    });

    it.each(['etudiants', 'cours'])(
      'supprime en cascade avec /%s',
      async (parent) => {
        const created = await http()
          .post('/api/cours-etudiants')
          .send({ etudiantId, coursId, date })
          .expect(201);
        const parentId = parent === 'etudiants' ? etudiantId : coursId;
        await http().delete(`/api/${parent}/${parentId}`).expect(204);
        await http().get(`/api/cours-etudiants/${created.body.id}`).expect(404);

        if (parent === 'etudiants') {
          const res = await http()
            .post('/api/etudiants')
            .send(etudiant)
            .expect(201);
          etudiantId = res.body.id;
        }
      },
    );
  });

  it('publie la documentation Swagger', async () => {
    const res = await http().get('/api/docs-json').expect(200);
    expect(Object.keys(res.body.paths).sort()).toEqual([
      '/api/cours',
      '/api/cours-etudiants',
      '/api/cours-etudiants/{id}',
      '/api/cours/{id}',
      '/api/etudiants',
      '/api/etudiants/{id}',
    ]);
  });
});
