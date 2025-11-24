export class Adoptante {
  id: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono?: string;
  direccion?: string;
  haTenidoMascotasAntes: boolean;

  constructor(partial: Partial<Adoptante>) {
    Object.assign(this, partial);
  }
}
