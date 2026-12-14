import { Component } from '@angular/core';

@Component({
  selector: 'app-styles',
  styleUrl: './styles.scss',
  templateUrl: './styles.html',
})
export class Styles {
  readonly colores = [
    { nombre: 'Verde carreras', variable: '$color-racing-green', hex: '#0b3d2a' },
    { nombre: 'Verde carreras oscuro', variable: '$color-racing-green-dark', hex: '#072a1d' },
    { nombre: 'Burdeos', variable: '$color-burgundy', hex: '#6b1d2e' },
    { nombre: 'Cuero', variable: '$color-leather', hex: '#8a5a2b' },
    { nombre: 'Cuero claro', variable: '$color-leather-light', hex: '#b98a55' },
    { nombre: 'Cromo', variable: '$color-chrome', hex: '#c8ccd2' },
    { nombre: 'Crema', variable: '$color-cream', hex: '#f5eedc' },
    { nombre: 'Oro (foco)', variable: '$color-gold', hex: '#e2b94a' },
    { nombre: 'Tinta', variable: '$color-ink', hex: '#231a12' },
  ];

  readonly espaciados = [
    { variable: '$space-xs', valor: '0.25rem' },
    { variable: '$space-sm', valor: '0.5rem' },
    { variable: '$space-md', valor: '1rem' },
    { variable: '$space-lg', valor: '1.5rem' },
    { variable: '$space-xl', valor: '2.5rem' },
    { variable: '$space-xxl', valor: '4rem' },
  ];
}
