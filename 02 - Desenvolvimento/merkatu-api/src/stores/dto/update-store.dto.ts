import {
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';
import type { AccessStatus, StoreStatus } from '../store.entity.js';

export const storeStatuses: StoreStatus[] = ['Online', 'Atenção', 'Sem dados'];
export const accessStatuses: AccessStatus[] = ['Online', 'Offline', 'Sem dados'];

export class UpdateStoreDto {
  @IsOptional()
  @IsString()
  @Length(2, 100)
  name?: string;

  @IsOptional()
  @IsString()
  @Length(2, 150)
  condominium?: string;

  @IsOptional()
  @IsString()
  @Length(2, 100)
  city?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-Z]{2}$/)
  state?: string;

  @IsOptional()
  @IsIn(storeStatuses)
  status?: StoreStatus;

  @IsOptional()
  @IsNumber()
  @Min(-50)
  @Max(100)
  temperature?: number | null;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10000)
  power?: number | null;

  @IsOptional()
  @IsIn(accessStatuses)
  faceId?: AccessStatus;
}
