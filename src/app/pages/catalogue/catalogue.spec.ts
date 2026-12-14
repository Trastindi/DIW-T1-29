import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Catalogue } from './catalogue';
import { CochesService } from '../../coches.service';

describe('Catalogue', () => {
  const datos = [
    { id: 1, marca: 'CITROËN', modelo: '2CV', color: 'Gris', anno: 1948, categoria: 'Clásico anterior a 1966', potencia: 9, historia: '', imagen: '' },
    { id: 2, marca: 'JAGUAR', modelo: 'E-Type', color: 'Verde', anno: 1961, categoria: 'Clásico anterior a 1966', potencia: 265, historia: '', imagen: '' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalogue],
      providers: [provideRouter([]), { provide: CochesService, useValue: { coches: () => datos } }],
    }).compileComponents();
  });

  it('filtra por texto y potencia con signals', () => {
    const c = TestBed.createComponent(Catalogue).componentInstance;
    expect(c.filtrados().length).toBe(2);
    c.busqueda.set('jag');
    expect(c.filtrados().length).toBe(1);
    c.limpiar();
    c.potenciaMin.set(100);
    expect(c.filtrados()[0].marca).toBe('JAGUAR');
  });
});
