import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-schedule',
  standalone: true,
  styleUrl: './schedule.scss',
  templateUrl: './schedule.html',
})
export class Schedule {
  programa = [
    {
      hora: '08:00',
      acto: 'Apertura de secretaría y recogida de documentación',
      lugar: 'Plaza Mayor',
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
    { hora: '19:30', acto: 'Clausura', lugar: 'Plaza final' },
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
    { nombre: 'Llegada', descripcion: 'Desfile final y parque cerrado de exposición.' },
  ];
}
