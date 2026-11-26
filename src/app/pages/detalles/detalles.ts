import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';

import { CochesService } from '../../coches.service';

@Component({
  imports: [],
  selector: 'app-detalles',
  styleUrl: './detalles.css',
  templateUrl: './detalles.html',
})
export class Detalles {
  private servicio = inject(CochesService);
  private router = inject(Router);

  id = input();

  libro = computed(() => this.servicio.obtenerPorId(Number(this.id())));
  siguiente(idActual: number) {
    const idSiguiente = this.servicio.idSiguiente(idActual);
    this.router.navigate(['/coche', idSiguiente]);
  }
}
