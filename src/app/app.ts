import { Component, ElementRef, ViewChild, AfterViewInit, inject } from '@angular/core';
import { MapDataService, ZoneLayer } from './services/map-data'; // Importamos el servicio
import mapboxgl from 'mapbox-gl';

@Component({
  selector: 'app-root',
  standalone: true, // Asumo Angular moderno
  imports: [], // Si usas módulos, quita standalone e imports
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements AfterViewInit {
  @ViewChild('mapElement') mapElement!: ElementRef;
  map!: mapboxgl.Map;

  // Inyectamos el servicio de datos
  private dataService = inject(MapDataService);

  // Obtenemos las zonas del servicio
  zones: ZoneLayer[] = this.dataService.getZones();

  ngAfterViewInit() {
    // 1. Configuración Inicial
    (mapboxgl as any).accessToken = 'pk.eyJ1IjoiZHN2YXNrZyIsImEiOiJjbWo4dmRiNTkwNTl6M2dvdGhldm9ieTNmIn0.ggLmJu9vcEqwpQ8Za60_Qw';

    this.map = new mapboxgl.Map({
      container: this.mapElement.nativeElement,
      style: 'mapbox://styles/mapbox/dark-v11', // Estilo claro para ver mejor los colores
      center: [-74.095, 4.655], // Centro aproximado de nuestras 3 zonas
      zoom: 12
    });

    this.map.on('load', () => {
      this.initializeZones();
    });
  }

  initializeZones() {
    // AQUÍ ESTÁ LA MAGIA: Recorremos los datos y creamos capas automáticamente
    this.zones.forEach(zone => {

      // --- A. AGREGAR POLÍGONOS (ZONAS) ---

      // 1. Fuente del polígono
      this.map.addSource(`${zone.id}-poly-source`, {
        type: 'geojson',
        data: zone.polygons
      });

      // 2. Capa de relleno (Fill)
      this.map.addLayer({
        id: `${zone.id}-fill`,
        type: 'fill',
        source: `${zone.id}-poly-source`,
        paint: {
          'fill-color': zone.color,
          'fill-opacity': 0.4
        }
      });

      // 3. Capa de borde (Line)
      this.map.addLayer({
        id: `${zone.id}-line`,
        type: 'line',
        source: `${zone.id}-poly-source`,
        paint: {
          'line-color': zone.color,
          'line-width': 2
        }
      });

      // --- B. AGREGAR PUNTOS (POIs) ---

      // 4. Fuente de los puntos
      this.map.addSource(`${zone.id}-points-source`, {
        type: 'geojson',
        data: zone.points
      });

      // 5. Capa visual de los puntos (Círculos blancos con borde del color de la zona)
      this.map.addLayer({
        id: `${zone.id}-points-layer`,
        type: 'circle',
        source: `${zone.id}-points-source`,
        paint: {
          'circle-radius': 8,
          'circle-color': '#FFFFFF',
          'circle-stroke-width': 3,
          'circle-stroke-color': zone.color
        }
      });

      // --- C. INTERACTIVIDAD (CLIC EN PUNTOS) ---

      this.map.on('click', `${zone.id}-points-layer`, (e: any) => {
        const props = e.features[0].properties;
        const coordinates = e.features[0].geometry.coordinates.slice();

        // Creamos el HTML del Popup
        // OJO: El botón tiene un onclick clásico de HTML porque está fuera de Angular
        const popupContent = `
          <div style="font-family: sans-serif; padding: 5px;">
            <h3 style="color: ${zone.color}; margin: 0;">${props.title}</h3>
            <p>${props.info}</p>
            <button style="
              background: ${zone.color};
              color: white;
              border: none;
              padding: 5px 10px;
              border-radius: 4px;
              cursor: pointer;"
              onclick="alert('Has contactado a: ${props.title}')"
            >
              Contactar
            </button>
          </div>
        `;

        new mapboxgl.Popup()
          .setLngLat(coordinates)
          .setHTML(popupContent)
          .addTo(this.map);
      });

      // Cambiar cursor a manito
      this.map.on('mouseenter', `${zone.id}-points-layer`, () => {
        this.map.getCanvas().style.cursor = 'pointer';
      });
      this.map.on('mouseleave', `${zone.id}-points-layer`, () => {
        this.map.getCanvas().style.cursor = '';
      });

    });
  }
}
