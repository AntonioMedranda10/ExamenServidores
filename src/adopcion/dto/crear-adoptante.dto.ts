import { IsString, IsEmail, IsOptional, IsBoolean } from 'class-validator';

export class CrearAdoptanteDto {
  @IsString()
  nombres: string;

  @IsString()
  apellidos: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsString()
  direccion?: string;

  @IsBoolean()
  haTenidoMascotasAntes: boolean;
}
