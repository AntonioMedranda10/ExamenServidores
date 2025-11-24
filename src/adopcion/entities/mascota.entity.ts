export class Mascota {
  id: string;
  nombre: string;
  tipo: string;
  raza?: string;
  edad: number;
  sexo: 'M' | 'F' | 'U';
  descripcion?: string;
  imagenes?: string[];
  estado: 'disponible' | 'adoptada' | 'pendiente';

  constructor(partial: Partial<Mascota>) {
    Object.assign(this, partial);
  }
}
