import { Service } from '@angular/core';

interface Coche {
    id: number;
    marca: string;
    modelo: string;
    color: string;
    anno: number;
    historia: string;
    imagen: string;
}

@Service()
export class CochesService {
    private coches: Coche[] = [
        {
            id: 1,
            marca: 'CITROËN',
            modelo: 'Traction 11B Perfo',
            color: 'Negro',
            anno: 1954,
            historia: "Traction Avant 11B de 1954 con motor Perfo de 1.911 cm³. Conserva su color negro original y la matrícula original de Barcelona. Según el anuncio, tiene 56.500 km reales y ha permanecido en la misma familia desde nuevo, con un único propietario.",
            imagen: "images/citroen-traction-11b-perfo.png"
        },
        {
            id: 2,
            marca: 'DODGE',
            modelo: 'Camión Carnero',
            color: 'Rojo',
            anno: 1940,
            historia: "Camión Dodge de 1940 con motor de gasolina, anunciado en buen estado general y con el motor pendiente de restauración. Dispone de carrocería de madera con laterales abatibles y equipo de gasógeno de la marca JUTNE.",
            imagen: "images/dodge-camion-carnero.png"
        },
        {
            id: 3,
            marca: 'SEAT',
            modelo: '600 D',
            color: 'Beige',
            anno: 1967,
            historia: "SEAT 600 D de 1967, anunciado en muy buen estado y restaurado con piezas originales, incluida la tapicería. Su propietario lo pone a la venta por falta de uso.",
            imagen: "images/seat-600-d.png"
        },
        // {
        //     id: 4,
        //     marca: 'MERCEDES-BENZ',
        //     modelo: 'SLK 230 Kompressor Special Edition',
        //     color: 'Plata',
        //     anno: 0,
        //     historia: "Mercedes-Benz SLK de la generación R170 en su versión Special Edition, acabado en color plata. El anuncio destaca elementos específicos de esta edición, como los asientos de cuero perforado y el cuadro de instrumentos con esferas plateadas.",
        //     imagen: "images/mercedes-benz-slk-230-kompressor-special-edition.png"
        // },
        // {
        //     id: 5,
        //     marca: 'MORRIS',
        //     modelo: 'Mini 850',
        //     color: 'Rojo',
        //     anno: 1975,
        //     historia: "Morris Mini 850 matriculado en enero de 1975. Según el anuncio, conserva todas sus piezas originales, tiene 37.642 km y se encuentra en perfecto estado, habiendo permanecido siempre en garaje.",
        //     imagen: "images/morris-mini-850.png"
        // },
        // {
        //     id: 6,
        //     marca: 'ROVER',
        //     modelo: 'Mini 1.3i',
        //     color: 'Negro',
        //     anno: 1992,
        //     historia: "Rover Mini 1.3i de 1992 equipado con neumáticos Yokohama y catalizador y escape Cumbre. El anuncio indica que supera la prueba de emisiones de la ITV y que incorpora numerosos extras.",
        //     imagen: "images/rover-mini-1-3i.png"
        // },
        {
            id: 7,
            marca: 'AUDI',
            modelo: '80',
            color: 'Negro',
            anno: 1990,
            historia: "pertenece a la cuarta generación del modelo (conocida como B4, en producción entre 1991 y 1995), famosa por su gran calidad de construcción, carrocería totalmente galvanizada y excelente aislamiento",
            imagen: "images/audi-80-1990.png"
        }
    ];

    obtenerTodos(): Coche[]{
        return this.coches;
    }
}
