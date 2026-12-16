import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

export type StoreStatus = 'Online' | 'Atenção' | 'Sem dados';
export type AccessStatus = 'Online' | 'Offline' | 'Sem dados';

@Entity('stores')
export class StoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 150 })
  condominium: string;

  @Column({ length: 100 })
  city: string;

  @Column({ length: 2 })
  state: string;

  @Column({ length: 20, default: 'Sem dados' })
  status: StoreStatus;

  @Column({ type: 'real', nullable: true })
  temperature: number | null;

  @Column({ type: 'real', nullable: true })
  power: number | null;

  @Column({ length: 20, default: 'Sem dados' })
  faceId: AccessStatus;

  @Column({ type: 'timestamptz', nullable: true })
  updatedAt: Date | null;

  @Column({ default: false })
  isDemo: boolean;
}
