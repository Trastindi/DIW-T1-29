import { Service, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Coche {
  id: number;
  marca: string;
  modelo: string;
  color: string;
  anno: number;
  categoria: string;
  potencia: number;
  historia: string;
  imagen: string;
}

@Service()
export class CochesService {
  private http = inject(HttpClient);

  /** Estado reactivo con los coches cargados desde el JSON local (mock). */
  readonly coches = signal<Coche[]>([]);

  constructor() {
    this.http.get<Coche[]>('data/coches.json').subscribe((datos) => this.coches.set(datos));
  }

  obtenerTodos(): Coche[] {
    return this.coches();
  }

  obtenerPorId(id: number): Coche | undefined {
    return this.coches().find((c) => c.id === id);
  }

  idSiguiente(idActual: number): number {
    const lista = this.coches();
    const indice = lista.findIndex((c) => c.id === idActual);
    return lista[(indice + 1) % lista.length].id;
  }

  idAnterior(idActual: number): number {
    const lista = this.coches();
    const indice = lista.findIndex((c) => c.id === idActual);
    return lista[(indice - 1 + lista.length) % lista.length].id;
  }
}
