import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CochesService } from '../../coches.service';

@Component({
  imports: [RouterLink],
  selector: 'app-index',
  styleUrl: './index.scss',
  templateUrl: './index.html',
})
export class Index {
  private servicio = inject(CochesService);

  private readonly idsDestacados = [14, 15, 11, 17];

  destacados = computed(() =>
    this.servicio.coches().filter((c) => this.idsDestacados.includes(c.id)),
  );
}
