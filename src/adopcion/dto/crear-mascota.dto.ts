import { IsString, IsOptional, IsNumber, IsIn, IsArray, ArrayNotEmpty } from 'class-validator';

export class CrearMascotaDto {
  @IsString()
  nombre: string;

  @IsString()
  tipo: string;

  @IsOptional()
  @IsString()
  raza?: string;

  @IsNumber()
  edad: number;

  @IsIn(['M', 'F', 'U'])
  sexo: 'M' | 'F' | 'U';

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsArray()
  imagenes?: string[];
}
