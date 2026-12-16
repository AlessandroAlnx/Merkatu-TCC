import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppController } from '../src/app.controller.js';
import { CreateStoreDto } from '../src/stores/dto/create-store.dto.js';
import { StoreEntity } from '../src/stores/store.entity.js';
import { StoresController } from '../src/stores/stores.controller.js';
import { StoresService } from '../src/stores/stores.service.js';

describe('Merkatu API (e2e)', () => {
  let app: INestApplication;
  const stores: StoreEntity[] = [];
  const storesService = {
    findAll: vi.fn(async () => stores),
    create: vi.fn(async (input: CreateStoreDto) => {
      const store = Object.assign(new StoreEntity(), input, {
        id: stores.length + 1,
        status: 'Sem dados',
        temperature: null,
        power: null,
        faceId: 'Sem dados',
        updatedAt: null,
        isDemo: false,
      })
      stores.push(store)
      return store
    }),
    update: vi.fn(async (id: number, input: Partial<StoreEntity>) => Object.assign(new StoreEntity(), { id }, input)),
  }

  beforeEach(async () => {
    stores.length = 0
    const moduleFixture = await Test.createTestingModule({
      controllers: [AppController, StoresController],
      providers: [{ provide: StoresService, useValue: storesService }],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
  });

  it('creates a store and returns it in the list', async () => {
    const input = {
      name: 'Loja Centro',
      condominium: 'Residencial Parque',
      city: 'Florianópolis',
      state: 'SC',
    }

    await request(app.getHttpServer()).post('/api/stores').send(input).expect(201)
    const response = await request(app.getHttpServer()).get('/api/stores').expect(200)

    expect(response.body).toHaveLength(1)
    expect(response.body[0]).toMatchObject(input)
  })

  it('rejects invalid state abbreviations', async () => {
    await request(app.getHttpServer())
      .post('/api/stores')
      .send({ name: 'Loja Centro', condominium: 'Residencial Parque', city: 'Florianópolis', state: 'Santa Catarina' })
      .expect(400)
  })

  it('updates readings and rejects invalid values', async () => {
    const ok = await request(app.getHttpServer())
      .patch('/api/stores/1')
      .send({ temperature: 22.5, power: null, status: 'Online', faceId: 'Offline' })
      .expect(200)
    expect(ok.body).toMatchObject({ id: 1, temperature: 22.5, power: null })

    await request(app.getHttpServer()).patch('/api/stores/1').send({ status: 'Quebrada' }).expect(400)
    await request(app.getHttpServer()).patch('/api/stores/1').send({ temperature: 999 }).expect(400)
  })

  it('reports API health', async () => {
    await request(app.getHttpServer()).get('/api/health').expect(200, { status: 'ok' })
  });

  afterEach(async () => {
    await app.close();
  });
});
