import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { CochesService } from '../../coches.service';

@Component({
  imports: [RouterLink],
  selector: 'app-detalles',
  styleUrl: './detalles.scss',
  templateUrl: './detalles.html',
})
export class Detalles {
  private servicio = inject(CochesService);
  private router = inject(Router);

  id = input<string>();

  coche = computed(() => this.servicio.obtenerPorId(Number(this.id())));

  siguiente(idActual: number) {
    this.router.navigate(['/catalogue', this.servicio.idSiguiente(idActual)]);
  }

  anterior(idActual: number) {
    this.router.navigate(['/catalogue', this.servicio.idAnterior(idActual)]);
  }
}
