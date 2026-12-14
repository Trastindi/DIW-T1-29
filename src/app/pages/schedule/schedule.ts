import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from '@angular/core';
import * as L from 'leaflet';

@Component({
  imports: [],
  selector: 'app-schedule',
  styleUrl: './schedule.scss',
  templateUrl: './schedule.html',
})
export class Schedule implements OnDestroy {
  private contenedorMapa = viewChild.required<ElementRef<HTMLDivElement>>('mapa');
  private mapa?: L.Map;

  /** Puntos de la ruta (coordenadas orientativas) */
  puntosRuta: { nombre: string; coords: L.LatLngTuple }[] = [
    { nombre: 'Punto de encuentro · Clasicos Motor Club', coords: [40.50607606923263, -3.5491024690069013] },
    { nombre: 'Salida · Ayuntamiento de Colmenar Viejo', coords: [40.659507843227026, -3.764057442020638] },
    { nombre: 'Control horario 1 · Manzanares el Real', coords: [40.7288, -3.864] },
    { nombre: 'Parada de comida · Miraflores de la Sierra', coords: [40.8095, -3.7752] },
    { nombre: 'Control horario final · Bustarviejo', coords: [40.853, -3.706] },
    { nombre: 'Llegada · Torrelaguna', coords: [40.8272, -3.5329] },
    { nombre: 'Despedida y fin de la quedada · Clasicos Motor Club', coords: [40.50607606923263, -3.5491024690069013] },
  ];

  constructor() {
    afterNextRender(() => this.crearMapa());
  }

  private crearMapa() {
    this.mapa = L.map(this.contenedorMapa().nativeElement, { scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.mapa);

    const linea = L.polyline(
      this.puntosRuta.map((p) => p.coords),
      { color: '#6b1d2e', weight: 5, dashArray: '10 8' },
    ).addTo(this.mapa);

    this.puntosRuta.forEach((p, i) => {
      const final = i === this.puntosRuta.length - 1;
      L.circleMarker(p.coords, {
        radius: 9,
        color: '#fffaf0',
        weight: 3,
        fillColor: i === 0 || final ? '#6b1d2e' : '#0b3d2a',
        fillOpacity: 1,
      })
        .bindTooltip(p.nombre)
        .bindPopup(`<strong>${i === 0 ? 'Salida' : final ? 'Llegada' : 'Punto ' + i}</strong><br>${p.nombre}`)
        .addTo(this.mapa!);
    });

    this.mapa.fitBounds(linea.getBounds(), { padding: [30, 30] });
  }

  ngOnDestroy() {
    this.mapa?.remove();
  }

  programa = [
    {
      hora: '08:00',
      acto: 'Apertura de secretaría y recogida de documentación',
      lugar: 'Clasicos Motor Club',
    },
    {
      hora: '08:00–09:30',
      acto: 'Verificaciones administrativas y técnicas',
      lugar: 'Plaza Mayor',
    },
    { hora: '09:00–10:15', acto: 'Concentración y exposición estática', lugar: 'Plaza Mayor' },
    { hora: '10:00', acto: 'Briefing y entrega del libro de ruta', lugar: 'Plaza Mayor' },
    { hora: '10:30', acto: 'Salida oficial del primer vehículo', lugar: 'Plaza Mayor' },
    { hora: '10:30–12:30', acto: 'Etapa 1', lugar: 'Carretera secundaria' },
    { hora: '12:30–13:00', acto: 'Parada y control horario', lugar: 'Localidad intermedia' },
    { hora: '13:00–14:30', acto: 'Comida de participantes', lugar: 'Restaurante colaborador' },
    { hora: '14:30–16:30', acto: 'Etapa 2', lugar: 'Carretera de montaña o valle' },
    { hora: '16:45', acto: 'Llegada y exposición final', lugar: 'Plaza o paseo final' },
    { hora: '18:00', acto: 'Publicación de la clasificación', lugar: 'Tablón oficial' },
    {
      hora: '18:30',
      acto: 'Entrega de trofeos y concurso de elegancia',
      lugar: 'Escenario principal',
    },
    { hora: '19:30', acto: 'Clausura', lugar: 'Clasicos Motor Club' },
  ];

  etapas = [
    { nombre: 'Salida', descripcion: 'Concentración en la Plaza Mayor (km 0).' },
    {
      nombre: 'Tramo urbano',
      descripcion: 'Desfile por el casco histórico, unos 5 km a velocidad reducida.',
    },
    { nombre: 'Etapa 1', descripcion: 'Carretera panorámica de unos 45 km con control de paso.' },
    { nombre: 'Control horario 1', descripcion: 'Repostaje y descanso, unos 30 min.' },
    { nombre: 'Parada de comida', descripcion: 'Exposición de vehículos al público.' },
    {
      nombre: 'Etapa 2',
      descripcion: 'Unos 40 km de montaña o valle, con prueba de regularidad opcional.',
    },
    { nombre: 'Control horario final', descripcion: 'Comprobación de tiempos.' },
    { nombre: 'Llegada', descripcion: 'Desfile final y vuelta al club.' },
    { nombre: 'Fin', descripcion: 'Exposición estatica' },
  ];
}
