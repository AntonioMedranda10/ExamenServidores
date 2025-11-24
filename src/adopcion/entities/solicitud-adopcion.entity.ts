export class SolicitudAdopcion {
  id: string;
  mascotaId: string;
  adoptanteId: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  createdAt: Date;
  notas?: string;

  constructor(partial: Partial<SolicitudAdopcion>) {
    Object.assign(this, partial);
  }
}
