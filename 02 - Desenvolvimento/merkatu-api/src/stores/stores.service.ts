import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { UpdateStoreDto } from './dto/update-store.dto.js';
import { StoreEntity } from './store.entity.js';

const demoStores: Array<Partial<StoreEntity>> = [
  { name: 'Cobrasol', condominium: 'Condomínio demonstrativo', city: 'São José', state: 'SC', status: 'Online', temperature: 21.8, power: 11.2, faceId: 'Online', updatedAt: new Date(Date.now() - 60_000), isDemo: true },
  { name: 'Centro', condominium: 'Condomínio demonstrativo', city: 'Florianópolis', state: 'SC', status: 'Online', temperature: 22.4, power: 12.8, faceId: 'Online', updatedAt: new Date(Date.now() - 120_000), isDemo: true },
  { name: 'Kobrasol II', condominium: 'Condomínio demonstrativo', city: 'São José', state: 'SC', status: 'Online', temperature: 21.5, power: 10.9, faceId: 'Online', updatedAt: new Date(Date.now() - 60_000), isDemo: true },
  { name: 'Continente', condominium: 'Condomínio demonstrativo', city: 'Florianópolis', state: 'SC', status: 'Atenção', temperature: 24.3, power: 13.6, faceId: 'Offline', updatedAt: new Date(Date.now() - 480_000), isDemo: true },
  { name: 'Palhoça', condominium: 'Condomínio demonstrativo', city: 'Palhoça', state: 'SC', status: 'Online', temperature: 22.1, power: 9.7, faceId: 'Online', updatedAt: new Date(Date.now() - 180_000), isDemo: true },
  { name: 'Beira-Mar', condominium: 'Condomínio demonstrativo', city: 'Florianópolis', state: 'SC', status: 'Online', temperature: 21.9, power: 8.9, faceId: 'Online', updatedAt: new Date(Date.now() - 60_000), isDemo: true },
];

@Injectable()
export class StoresService implements OnModuleInit {
  constructor(
    @InjectRepository(StoreEntity)
    private readonly storesRepository: Repository<StoreEntity>,
  ) {}

  async onModuleInit(): Promise<void> {
    if ((await this.storesRepository.count()) === 0) {
      await this.storesRepository.save(
        demoStores.map((store) => this.storesRepository.create(store)),
      );
    }
  }

  findAll(): Promise<StoreEntity[]> {
    return this.storesRepository.find({ order: { id: 'ASC' } });
  }

  create(input: CreateStoreDto): Promise<StoreEntity> {
    const store = this.storesRepository.create({
      name: input.name,
      condominium: input.condominium,
      city: input.city,
      state: input.state.toUpperCase(),
    });

    return this.storesRepository.save(store);
  }

  async update(id: number, input: UpdateStoreDto): Promise<StoreEntity> {
    const store = await this.storesRepository.findOneBy({ id });
    if (!store) throw new NotFoundException('Loja não encontrada.');

    const { state, ...fields } = input;
    Object.assign(store, fields);
    if (state !== undefined) store.state = state.toUpperCase();

    // Alterar leituras ou status as torna dados reais, então a loja deixa de ser demonstração
    const changedReadings = ['status', 'temperature', 'power', 'faceId'].some(
      (key) => key in input,
    );
    if (changedReadings) {
      store.updatedAt = new Date();
      store.isDemo = false;
    }

    await this.storesRepository.save(store);
    return this.storesRepository.findOneByOrFail({ id });
  }

  async remove(id: number): Promise<void> {
    const result = await this.storesRepository.delete(id);
    if (!result.affected) throw new NotFoundException('Loja não encontrada.');
  }
}
