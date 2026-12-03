import 'dotenv/config';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { Stage } from '@prisma/client';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('SmartStage API (e2e, MySQL)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    if (app) await app.close();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('liste les offres de MySQL et charge leurs détails', async () => {
    const response = await request(app.getHttpServer())
      .get('/stages')
      .expect(200);
    const stages = response.body as Stage[];
    expect(Array.isArray(stages)).toBe(true);
    expect(stages.length).toBeGreaterThan(0);
    for (const stage of stages) {
      await request(app.getHttpServer())
        .get(`/stages/${stage.id}`)
        .expect(200)
        .expect(stage);
    }
  });

  it('renvoie 400 pour un identifiant non entier', async () => {
    await request(app.getHttpServer()).get('/stages/abc').expect(400);
    await request(app.getHttpServer()).get('/stages/1.5').expect(400);
  });

  it('renvoie 404 pour une offre absente', async () => {
    const response = await request(app.getHttpServer())
      .get('/stages')
      .expect(200);
    const ids = new Set((response.body as Stage[]).map((stage) => stage.id));
    let absentId = 2147483647;
    while (ids.has(absentId)) absentId--;
    await request(app.getHttpServer()).get(`/stages/${absentId}`).expect(404);
  });
});
