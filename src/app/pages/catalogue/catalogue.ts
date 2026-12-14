import { Component, inject, computed } from '@angular/core';
import { CochesService } from '../../coches.service';

import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-catalogue',
  styleUrl: './catalogue.scss',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  private servicio = inject(CochesService);

  lista = computed(() => this.servicio.obtenerTodos());
}
