import { Component, inject, computed } from '@angular/core';
import { CochesService } from '../../coches.service';

@Component({
  imports: [],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  private servicio = inject(CochesService);

  lista = computed(() => this.servicio.obtenerTodos());
}
