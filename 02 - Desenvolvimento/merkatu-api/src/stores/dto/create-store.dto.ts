import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class CreateStoreDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  name: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 150)
  condominium: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  city: string;

  @IsString()
  @Matches(/^[a-zA-Z]{2}$/)
  state: string;
}
