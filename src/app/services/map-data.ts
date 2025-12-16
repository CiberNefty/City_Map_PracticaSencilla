import { Injectable } from '@angular/core';

// Interfaz para ordenar nuestros tipos de datos
export interface ZoneLayer {
  id: string;
  name: string;
  color: string;
  polygons: any; // GeoJSON del área
  points: any;   // GeoJSON de los puntos internos
}

@Injectable({
  providedIn: 'root'
})
export class MapDataService {

  constructor() { }

  getZones(): ZoneLayer[] {
    return [
      {
        id: 'zona-residencial',
        name: 'Zona Residencial',
        color: '#00FF00', // Verde
        polygons: {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [-74.090, 4.650], [-74.080, 4.650],
              [-74.080, 4.640], [-74.090, 4.640],
              [-74.090, 4.650]
            ]]
          }
        },
        points: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [-74.085, 4.645] },
              properties: { title: 'Casa Modelo', info: 'Vivienda familiar de 3 pisos.' }
            }
          ]
        }
      },
      {
        id: 'zona-comercial',
        name: 'Zona Comercial',
        color: '#0000FF', // Azul
        polygons: {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [-74.100, 4.660], [-74.090, 4.660],
              [-74.090, 4.650], [-74.100, 4.650],
              [-74.100, 4.660]
            ]]
          }
        },
        points: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [-74.095, 4.655] },
              properties: { title: 'Centro Comercial', info: 'Abierto 24 horas.' }
            }
          ]
        }
      },
      {
        id: 'zona-industrial',
        name: 'Zona Industrial',
        color: '#FF0000', // Rojo
        polygons: {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [-74.110, 4.670], [-74.100, 4.670],
              [-74.100, 4.660], [-74.110, 4.660],
              [-74.110, 4.670]
            ]]
          }
        },
        points: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [-74.105, 4.665] },
              properties: { title: 'Fábrica Textil', info: 'Entrada solo personal autorizado.' }
            }
          ]
        }
      }
    ];
  }
}
