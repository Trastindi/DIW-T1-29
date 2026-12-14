import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';

import { CochesService } from '../../coches.service';

@Component({
  imports: [],
  selector: 'app-detalles',
  styleUrl: './detalles.scss',
  templateUrl: './detalles.html',
})
export class Detalles {
  private servicio = inject(CochesService);
  private router = inject(Router);

  id = input();

  coche = computed(() => this.servicio.obtenerPorId(Number(this.id())));

  siguiente(idActual: number) {
    const idSiguiente = this.servicio.idSiguiente(idActual);
    this.router.navigate(['/catalogue', idSiguiente]);
  }

  anterior(idActual: number) {
    const idAnterior = this.servicio.idAnterior(idActual);
    this.router.navigate(['/catalogue', idAnterior]);
  }
}
