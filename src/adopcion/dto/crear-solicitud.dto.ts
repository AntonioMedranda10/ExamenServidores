import { IsString, IsOptional } from 'class-validator';

export class CrearSolicitudDto {
  @IsString()
  mascotaId: string;

  @IsString()
  adoptanteId: string;

  @IsOptional()
  @IsString()
  notas?: string;
}
