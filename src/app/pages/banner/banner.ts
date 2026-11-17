import { Component,inject, computed, input } from '@angular/core';
import { CochesService } from '../../coches.service';

@Component({
  imports: [],
  selector: 'app-banner',
  styleUrl: './banner.css',
  templateUrl: './banner.html',
})

export class Banner {
  private servicio = inject(CochesService);

  anno = input<number>();

  lista = computed(() => this.servicio.obtenerTodos());
}
