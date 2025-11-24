import { IsOptional, IsString, IsNumber, IsArray, IsIn } from 'class-validator';

export class ActualizarMascotaDto {
	@IsOptional()
	@IsString()
	nombre?: string;

	@IsOptional()
	@IsString()
	tipo?: string;

	@IsOptional()
	@IsString()
	raza?: string;

	@IsOptional()
	@IsNumber()
	edad?: number;

	@IsOptional()
	@IsIn(['M', 'F', 'U'])
	sexo?: 'M' | 'F' | 'U';

	@IsOptional()
	@IsString()
	descripcion?: string;

	@IsOptional()
	@IsArray()
	imagenes?: string[];
}
