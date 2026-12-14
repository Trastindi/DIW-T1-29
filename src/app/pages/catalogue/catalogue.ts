import { Component, inject, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CochesService } from '../../coches.service';

@Component({
  imports: [RouterLink],
  selector: 'app-catalogue',
  styleUrl: './catalogue.scss',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  private servicio = inject(CochesService);

  // Estado reactivo local de los filtros
  busqueda = signal('');
  categoria = signal('');
  potenciaMin = signal(0);

  // Categorías disponibles derivadas de los datos
  categorias = computed(() => [...new Set(this.servicio.coches().map((c) => c.categoria))]);

  // Lista filtrada en tiempo real
  filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const cat = this.categoria();
    const min = this.potenciaMin();
    return this.servicio
      .coches()
      .filter(
        (c) =>
          (!texto || `${c.marca} ${c.modelo}`.toLowerCase().includes(texto)) &&
          (!cat || c.categoria === cat) &&
          c.potencia >= min,
      );
  });

  total = computed(() => this.servicio.coches().length);

  alCambiarBusqueda(evento: Event) {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  alCambiarCategoria(evento: Event) {
    this.categoria.set((evento.target as HTMLSelectElement).value);
  }

  alCambiarPotencia(evento: Event) {
    this.potenciaMin.set(Number((evento.target as HTMLInputElement).value));
  }

  limpiar() {
    this.busqueda.set('');
    this.categoria.set('');
    this.potenciaMin.set(0);
  }
}
