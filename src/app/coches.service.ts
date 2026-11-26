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
      historia:
        'Traction Avant 11B de 1954 con motor Perfo de 1.911 cm³ y 56 CV. El motor Perfo llegó al 11B en marzo de 1939, con carburador vertical, culata nueva y mayor compresión, y el Traction Avant se fabricó hasta 1957. Según el anuncio, conserva su color negro original y la matrícula original de Barcelona, tiene 56.500 km reales y ha permanecido en la misma familia desde nuevo, con un único propietario.',
      imagen: 'images/citroen-traction-11b-perfo.png',
    },
    {
      id: 2,
      marca: 'DODGE',
      modelo: 'Camión Carnero',
      color: 'Rojo',
      anno: 1940,
      historia:
        'Camión Dodge de 1940, de la serie V de la gama Job-Rated (1939-1947), con cabina de acero de líneas aerodinámicas y motor de gasolina de seis cilindros. En España se le conoce como "carnero" por el emblema del carnero que lucían los Dodge. Según el anuncio, está en buen estado general, con el motor pendiente de restauración, y conserva su carrocería de madera con laterales abatibles y un equipo de gasógeno de la marca JUTNE, el sistema que sustituyó a la gasolina durante la escasez de la posguerra.',
      imagen: 'images/dodge-camion-carnero.png',
    },
    {
      id: 3,
      marca: 'SEAT',
      modelo: '600 D',
      color: 'Beige',
      anno: 1967,
      historia:
        'SEAT 600 D de 1967, de la segunda serie (desde mediados de 1966), con depósito de combustible más grande y detalles estéticos tomados del SEAT 850. El 600 D, con motor trasero de 767 cm³ y 25 CV, se fabricó entre julio de 1963 y febrero de 1970 (418.035 unidades) y alcanzaba 108 km/h. Este ejemplar se anuncia en muy buen estado y restaurado con piezas originales, incluida la tapicería; su propietario lo vende por falta de uso.',
      imagen: 'images/seat-600-d.png',
    },
    {
      id: 4,
      marca: 'MERCEDES-BENZ',
      modelo: 'SLK 230 Kompressor Special Edition',
      color: 'Plata',
      anno: 2002,
      historia:
        'Mercedes-Benz SLK de la generación R170 (1996-2004) en su versión Special Edition de 2002, con motor 2.3 Kompressor de cuatro cilindros y 197 CV. Su techo rígido plegable Vario se recoge en 25 segundos y convierte el roadster en cupé. La edición se distingue por la tapicería de cuero perforado, el cuadro de instrumentos con esferas plateadas y las llantas de 17 pulgadas, y el anuncio la presenta en color plata.',
      imagen: 'images/mercedes-benz-slk-230-kompressor-special-edition.png',
    },
    {
      id: 5,
      marca: 'MORRIS',
      modelo: 'Mini 850',
      color: 'Rojo',
      anno: 1975,
      historia:
        'Morris Mini 850 matriculado en enero de 1975, con el diseño que BMC lanzó en agosto de 1959 como Austin Seven y Morris Mini Minor. En España, AUTHI montó Mini en su fábrica de Landaben (Pamplona), que SEAT compró en 1975. Según el anuncio, este ejemplar conserva todas sus piezas originales, tiene 37.642 km, se encuentra en perfecto estado y ha permanecido siempre en garaje.',
      imagen: 'images/morris-mini-850.png',
    },
    {
      id: 6,
      marca: 'ROVER',
      modelo: 'Mini 1.3i',
      color: 'Negro',
      anno: 1992,
      historia:
        'Rover Mini 1.3i de 1992, de la última etapa del Mini clásico, con motor 1.3 de inyección monopunto y catalizador. El anuncio indica que lleva neumáticos Yokohama y un catalizador y escape Cumbre, que supera la prueba de emisiones de la ITV y que incorpora numerosos extras.',
      imagen: 'images/rover-mini-1-3i.png',
    },
    {
      id: 7,
      marca: 'AUDI',
      modelo: '80',
      color: 'Negro',
      anno: 1990,
      historia:
        'Audi 80 de la tercera generación (B3, código interno Typ 89, rebautizado Typ 8A en 1990), fabricada en Ingolstadt entre 1986 y 1991. Destacó por su carrocería totalmente galvanizada, su aerodinámica (Cd de 0,29) y su calidad de construcción, y fue el Audi 80 más exportado.',
      imagen: 'images/audi-80-1990.png',
    },
    {
      id: 8,
      marca: 'FORD',
      modelo: 'Model T',
      color: 'Negro',
      anno: 1908,
      historia:
        'El Ford T se presentó el 1 de octubre de 1908, con motor de cuatro cilindros de 2,9 litros y 20 CV. La cadena de montaje de Henry Ford redujo su precio de unos 850 dólares a 360 y permitió fabricar 15.007.033 unidades hasta 1927. En 1921 representaba casi el 57 % de la producción mundial de automóviles.',
      imagen: 'images/ford-model-t.png',
    },
    {
      id: 9,
      marca: 'VOLKSWAGEN',
      modelo: 'Escarabajo (Tipo 1)',
      color: 'Azul',
      anno: 1938,
      historia:
        'Concebido por Ferdinand Porsche como "coche del pueblo", con carrocería de Erwin Komenda y motor bóxer de cuatro cilindros refrigerado por aire y montado detrás. La producción en serie arrancó en 1945 bajo el control del oficial británico Ivan Hirst. La última unidad (la 21.529.464) salió de la planta mexicana de Puebla el 30 de julio de 2003.',
      imagen: 'images/volkswagen-escarabajo-tipo-1.png',
    },
    {
      id: 10,
      marca: 'CITROËN',
      modelo: '2CV',
      color: 'Gris',
      anno: 1948,
      historia:
        'Presentado en el Salón de París el 7 de octubre de 1948 como coche barato para la Francia rural: cuatro plazas, motor bóxer bicilíndrico de 375 cm³ refrigerado por aire y una suspensión capaz de cruzar un campo arado sin romper una cesta de huevos. Se fabricó hasta el 27 de julio de 1990 y superó los cinco millones de unidades, contando las furgonetas.',
      imagen: 'images/citroen-2cv.png',
    },
    {
      id: 11,
      marca: 'CITROËN',
      modelo: 'DS 19',
      color: 'Gris',
      anno: 1955,
      historia:
        'Presentado en el Salón de París el 5 de octubre de 1955, recibió 12.000 pedidos el primer día. Diseñado por Flaminio Bertoni y André Lefèbvre, fue el primer coche de serie con suspensión hidroneumática autonivelante, ideada por Paul Magès. Se fabricaron 1.455.746 unidades hasta el 24 de abril de 1975.',
      imagen: 'images/citroen-ds-19.png',
    },
    {
      id: 12,
      marca: 'FIAT',
      modelo: 'Nuova 500',
      color: 'Crema',
      anno: 1957,
      historia:
        'Presentado el 4 de julio de 1957, fue obra de Dante Giacosa y el primer Fiat con motor refrigerado por aire: un bicilíndrico trasero de 479 cm³ y 13 CV. Se fabricó hasta 1975 y alcanzó 3.893.294 unidades en total. Se considera uno de los primeros coches urbanos concebidos como tales.',
      imagen: 'images/fiat-nuova-500.png',
    },
    {
      id: 13,
      marca: 'PEGASO',
      modelo: 'Z-102',
      color: 'Rojo',
      anno: 1951,
      historia:
        'Deportivo español diseñado por Wifredo Ricart en ENASA, con motor V8 de aluminio y hasta 280 CV según versión. Se presentó en el Salón de París de 1951 y se fabricó hasta 1958 en un número muy reducido (unas 84 a 86 unidades). Costaba unas 500.000 pesetas, frente a las 70.000 de un SEAT 600. La carrocería más conocida es la de Touring Superleggera de Milán.',
      imagen: 'images/pegaso-z-102.png',
    },
    {
      id: 14,
      marca: 'MERCEDES-BENZ',
      modelo: '300 SL Alas de Gaviota',
      color: 'Plata',
      anno: 1954,
      historia:
        'Famoso por sus puertas de ala de gaviota, fue el primer automóvil con motor de gasolina de inyección directa, con 215 CV DIN y 245 km/h de velocidad máxima. El Gullwing se fabricó de 1954 a 1957, y la gama 300 SL, con la versión roadster, llegó hasta 1963 con 3.258 unidades.',
      imagen: 'images/mercedes-benz-300-sl.png',
    },
    {
      id: 15,
      marca: 'JAGUAR',
      modelo: 'E-Type',
      color: 'Verde',
      anno: 1961,
      historia:
        'Presentado en el Salón de Ginebra de marzo de 1961, alcanzaba 241 km/h (150 mph) y Enzo Ferrari lo llamó "el automóvil más bello jamás fabricado". Se fabricó hasta 1975 (79.817 unidades) con motores de seis cilindros de 3,8 y 4,2 litros y, al final, un V12 de 5,3 litros.',
      imagen: 'images/jaguar-e-type.png',
    },
    {
      id: 16,
      marca: 'FORD',
      modelo: 'Mustang 1964½',
      color: 'Rojo',
      anno: 1964,
      historia:
        'Presentado el 17 de abril de 1964 en la Feria Mundial de Nueva York, inauguró la clase de los "pony car". Costaba 2.368 dólares con el motor base de seis cilindros y 2,8 litros del Ford Falcon. Superó las 400.000 unidades vendidas el primer año (417.000), cuando Ford esperaba unas 100.000.',
      imagen: 'images/ford-mustang-1964.png',
    },
    {
      id: 17,
      marca: 'PORSCHE',
      modelo: '911',
      color: 'Blanco',
      anno: 1964,
      historia:
        'Presentado en Fráncfort el 12 de septiembre de 1963 como 901; Porsche cambió el nombre a 911 porque Peugeot reclamaba los nombres de tres cifras con un cero central. Diseño de Ferdinand Alexander "Butzi" Porsche y motor bóxer de seis cilindros refrigerado por aire, de 1.991 cm³ y 130 CV. Salió a la venta en 1964 y el 911 clásico se fabricó hasta 1989.',
      imagen: 'images/porsche-911.png',
    },
    {
      id: 18,
      marca: 'SEAT',
      modelo: '124',
      color: 'Blanco',
      anno: 1968,
      historia:
        'Derivado del Fiat 124 y fabricado por SEAT bajo licencia, se presentó en el Salón del Automóvil de Barcelona de 1968 para dar a SEAT un cinco plazas de más categoría que el 600 y el 850. Montaba un motor de 1.197 cm³ y 60 CV. Se fabricó en la Zona Franca de Barcelona y en Landaben (Pamplona) hasta 1980, y fue sustituido por el SEAT Ritmo.',
      imagen: 'images/seat-124.png',
    },
    {
      id: 19,
      marca: 'RENAULT',
      modelo: '4 (4L)',
      color: 'Azul',
      anno: 1961,
      historia:
        'Lanzado en julio de 1961 con motor delantero de 747 cm³ y tracción delantera, se fabricó en 28 países hasta 1992 y vendió unos ocho millones de unidades. En España lo produjo FASA-Renault en Valladolid desde 1963 y salió a la venta el 24 de febrero de 1964, con el motor Ventoux de 845 cm³.',
      imagen: 'images/renault-4.png',
    },
    {
      id: 20,
      marca: 'LAND ROVER',
      modelo: 'Series I',
      color: 'Verde',
      anno: 1948,
      historia:
        'Concebido por Maurice Wilks y presentado en el Salón del Automóvil de Ámsterdam de 1948, con carrocería de aluminio y un motor de gasolina de 1,6 litros y unos 50 CV. La Serie I se fabricó entre 1948 y 1958 y fue el origen de la saga de todoterrenos de la marca.',
      imagen: 'images/land-rover-series-i.png',
    },
  ];

  obtenerTodos(): Coche[] {
    return this.coches;
  }

  obtenerPorId(id: number): Coche | undefined {
    return this.coches.find((l) => l.id === id);
  }

  idSiguiente(idActual: number) {
    const indice = this.coches.findIndex((l) => l.id === idActual);
    return this.coches[(indice + 1) % this.coches.length].id;
  }

  idAnterior(idActual: number) {
    const indice = this.coches.findIndex((l) => l.id === idActual);
    if(indice > 0){
      return this.coches[(indice - 1) % this.coches.length].id;
    }
    else{
      return this.coches.length
    }
  }
}
