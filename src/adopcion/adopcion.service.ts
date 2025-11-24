import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Mascota } from './entities/mascota.entity';
import { Adoptante } from './entities/adoptante.entity';
import { SolicitudAdopcion } from './entities/solicitud-adopcion.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AdopcionService {
  private mascotas: Mascota[] = [];
  private adoptantes: Adoptante[] = [];
  private solicitudes: SolicitudAdopcion[] = [];

  createMascota(data: Partial<Mascota>): Mascota {
    const mascota = new Mascota({
      id: uuidv4(),
      estado: 'disponible',
      ...data,
    });
    this.mascotas.push(mascota);
    return mascota;
  }

  listarMascotas(): Mascota[] {
    return this.mascotas;
  }

  listarMascotasFiltradas(filtro: { tipo?: string; estado?: Mascota['estado'] }): Mascota[] {
    return this.mascotas.filter((m) => {
      if (filtro.tipo && m.tipo !== filtro.tipo) return false;
      if (filtro.estado && m.estado !== filtro.estado) return false;
      return true;
    });
  }

  obtenerMascota(id: string): Mascota {
    const m = this.mascotas.find((x) => x.id === id);
    if (!m) throw new NotFoundException('Mascota no encontrada');
    return m;
  }

  actualizarMascota(id: string, cambios: Partial<Mascota>): Mascota {
    const idx = this.mascotas.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Mascota no encontrada');
    this.mascotas[idx] = { ...this.mascotas[idx], ...cambios };
    return this.mascotas[idx];
  }

  eliminarMascota(id: string): void {
    const idx = this.mascotas.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Mascota no encontrada');
    // opcional: evitar eliminar si tiene solicitudes pendientes
    const tienePendientes = this.solicitudes.some((s) => s.mascotaId === id && s.estado === 'pendiente');
    if (tienePendientes) throw new BadRequestException('No se puede eliminar mascota con solicitudes pendientes');
    this.mascotas.splice(idx, 1);
  }

  crearAdoptante(data: Partial<Adoptante>): Adoptante {
    const adoptante = new Adoptante({ id: uuidv4(), ...data });
    this.adoptantes.push(adoptante);
    return adoptante;
  }

  actualizarAdoptante(id: string, cambios: Partial<Adoptante>): Adoptante {
    const idx = this.adoptantes.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Adoptante no encontrado');
    this.adoptantes[idx] = { ...this.adoptantes[idx], ...cambios };
    return this.adoptantes[idx];
  }

  obtenerAdoptante(id: string): Adoptante {
    const a = this.adoptantes.find((x) => x.id === id);
    if (!a) throw new NotFoundException('Adoptante no encontrado');
    return a;
  }

  eliminarAdoptante(id: string): void {
    const idx = this.adoptantes.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Adoptante no encontrado');
    const tieneSolicitudes = this.solicitudes.some((s) => s.adoptanteId === id);
    if (tieneSolicitudes) throw new BadRequestException('No se puede eliminar adoptante con solicitudes asociadas');
    this.adoptantes.splice(idx, 1);
  }

  crearSolicitud(data: Partial<SolicitudAdopcion>): SolicitudAdopcion {
    // validar existencia de mascota y adoptante
    const mascota = this.mascotas.find((m) => m.id === data.mascotaId);
    if (!mascota) throw new BadRequestException('Mascota no encontrada');
    const adoptante = this.adoptantes.find((a) => a.id === data.adoptanteId);
    if (!adoptante) throw new BadRequestException('Adoptante no encontrado');

    // regla de negocio: solo permitir solicitudes si la mascota está disponible
    if (mascota.estado !== 'disponible') throw new BadRequestException('La mascota no está disponible para adopción');

    // evitar solicitudes duplicadas pendientes del mismo adoptante para la misma mascota
    const duplicada = this.solicitudes.some((s) => s.mascotaId === data.mascotaId && s.adoptanteId === data.adoptanteId && s.estado === 'pendiente');
    if (duplicada) throw new BadRequestException('Ya existe una solicitud pendiente para esta mascota por este adoptante');

    const solicitud = new SolicitudAdopcion({
      id: uuidv4(),
      mascotaId: data.mascotaId,
      adoptanteId: data.adoptanteId,
      estado: 'pendiente',
      createdAt: new Date(),
      notas: data.notas,
    });

    this.solicitudes.push(solicitud);
    return solicitud;
  }

  listarSolicitudes(): SolicitudAdopcion[] {
    return this.solicitudes;
  }

  obtenerSolicitud(id: string): SolicitudAdopcion {
    const s = this.solicitudes.find((x) => x.id === id);
    if (!s) throw new NotFoundException('Solicitud no encontrada');
    return s;
  }

  // método para aprobar/rechazar (opcional para la Pregunta 1)
  cambiarEstadoSolicitud(id: string, estado: SolicitudAdopcion['estado']): SolicitudAdopcion {
    const idx = this.solicitudes.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Solicitud no encontrada');
    // al aprobar, verificar que la mascota esté aún disponible
    const solicitud = this.solicitudes[idx];
    if (estado === 'aprobada') {
      const mascota = this.mascotas.find((m) => m.id === solicitud.mascotaId);
      if (!mascota) throw new BadRequestException('Mascota asociada no encontrada');
      if (mascota.estado !== 'disponible') throw new BadRequestException('La mascota ya no está disponible');

      // aprobar: marcar mascota como adoptada
      mascota.estado = 'adoptada';

      // rechazar otras solicitudes pendientes para la misma mascota
      this.solicitudes.forEach((s) => {
        if (s.mascotaId === solicitud.mascotaId && s.id !== solicitud.id && s.estado === 'pendiente') {
          s.estado = 'rechazada';
        }
      });

      solicitud.estado = 'aprobada';
    } else {
      solicitud.estado = estado;
    }

    return solicitud;
  }

  eliminarSolicitud(id: string): void {
    const idx = this.solicitudes.findIndex((x) => x.id === id);
    if (idx === -1) throw new NotFoundException('Solicitud no encontrada');
    this.solicitudes.splice(idx, 1);
  }
}
