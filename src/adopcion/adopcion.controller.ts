import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { AdopcionService } from './adopcion.service';
import { CrearMascotaDto } from './dto/crear-mascota.dto';
import { ActualizarMascotaDto } from './dto/actualizar-mascota.dto';
import { CrearAdoptanteDto } from './dto/crear-adoptante.dto';
import { ActualizarAdoptanteDto } from './dto/actualizar-adoptante.dto';
import { CrearSolicitudDto } from './dto/crear-solicitud.dto';

@Controller()
export class AdopcionController {
  constructor(private readonly service: AdopcionService) {}

  // Mascotas
  @Post('mascotas')
  crearMascota(@Body() dto: CrearMascotaDto) {
    return this.service.createMascota(dto as any);
  }

  @Get('mascotas')
  listarMascotas(@Query('tipo') tipo?: string, @Query('estado') estado?: string) {
    if (tipo || estado) return this.service.listarMascotasFiltradas({ tipo, estado: estado as any });
    return this.service.listarMascotas();
  }

  @Get('mascotas/:id')
  obtenerMascota(@Param('id') id: string) {
    return this.service.obtenerMascota(id);
  }

  @Put('mascotas/:id')
  actualizarMascota(@Param('id') id: string, @Body() dto: ActualizarMascotaDto) {
    return this.service.actualizarMascota(id, dto as any);
  }

  @Delete('mascotas/:id')
  eliminarMascota(@Param('id') id: string) {
    return this.service.eliminarMascota(id);
  }

  // Adoptantes
  @Post('adoptantes')
  crearAdoptante(@Body() dto: CrearAdoptanteDto) {
    return this.service.crearAdoptante(dto as any);
  }

  @Get('adoptantes/:id')
  obtenerAdoptante(@Param('id') id: string) {
    return this.service.obtenerAdoptante(id);
  }

  @Put('adoptantes/:id')
  actualizarAdoptante(@Param('id') id: string, @Body() dto: ActualizarAdoptanteDto) {
    return this.service.actualizarAdoptante(id, dto as any);
  }

  @Delete('adoptantes/:id')
  eliminarAdoptante(@Param('id') id: string) {
    return this.service.eliminarAdoptante(id);
  }

  // Solicitudes
  @Post('solicitudes')
  crearSolicitud(@Body() dto: CrearSolicitudDto) {
    return this.service.crearSolicitud(dto as any);
  }

  @Get('solicitudes')
  listarSolicitudes() {
    return this.service.listarSolicitudes();
  }

  @Get('solicitudes/:id')
  obtenerSolicitud(@Param('id') id: string) {
    return this.service.obtenerSolicitud(id);
  }

  @Put('solicitudes/:id/estado')
  cambiarEstado(@Param('id') id: string, @Body('estado') estado: 'pendiente' | 'aprobada' | 'rechazada') {
    return this.service.cambiarEstadoSolicitud(id, estado);
  }

  @Delete('solicitudes/:id')
  eliminarSolicitud(@Param('id') id: string) {
    return this.service.eliminarSolicitud(id);
  }
}
