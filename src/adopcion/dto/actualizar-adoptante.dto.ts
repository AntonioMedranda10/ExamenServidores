import { IsOptional, IsString, IsEmail, IsBoolean } from 'class-validator';

export class ActualizarAdoptanteDto {
  @IsOptional()
  @IsString()
  nombres?: string;

  @IsOptional()
  @IsString()
  apellidos?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsString()
  direccion?: string;

  @IsOptional()
  @IsBoolean()
  haTenidoMascotasAntes?: boolean;
}
