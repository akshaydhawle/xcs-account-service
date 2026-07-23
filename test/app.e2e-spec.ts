import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AccountService (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/ht (GET)', () => {
    return request(app.getHttpServer())
      .get('/ht')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('/v1/accounts CRUD', async () => {
    const server = app.getHttpServer();

    const created = await request(server)
      .post('/v1/accounts')
      .send({ name: 'Acme', email: 'acme@example.com' })
      .expect(201);

    const body = created.body as { id: string };
    const id = body.id;

    await request(server).get('/v1/accounts').expect(200);
    await request(server).get(`/v1/accounts/${id}`).expect(200);

    await request(server)
      .put(`/v1/accounts/${id}`)
      .send({ name: 'Acme Corp', email: 'corp@example.com' })
      .expect(200);

    await request(server)
      .patch(`/v1/accounts/${id}`)
      .send({ name: 'Acme Inc' })
      .expect(200);

    await request(server).delete(`/v1/accounts/${id}`).expect(204);
  });
});
