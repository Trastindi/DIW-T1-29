import { Component, inject, computed, input } from '@angular/core';
import { CochesService } from '../../coches.service';

@Component({
  imports: [],
  selector: 'app-index',
  styleUrl: './index.scss',
  templateUrl: './index.html',
})
export class Index {
  private servicio = inject(CochesService);

  anno = input<number>();

  lista = computed(() => this.servicio.obtenerTodos());
}
