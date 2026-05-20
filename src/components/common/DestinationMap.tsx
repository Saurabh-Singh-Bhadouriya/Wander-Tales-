import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with Webpack/Vite
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapPoint {
  lat: number;
  lng: number;
  name: string;
  description?: string;
}

interface DestinationMapProps {
  points: MapPoint[];
  center?: [number, number];
  zoom?: number;
}

export function DestinationMap({ points, center, zoom = 13 }: DestinationMapProps) {
  const mapCenter = center || (points.length > 0 ? [points[0].lat, points[0].lng] : [0, 0]);

  return (
    <div className="w-full h-[400px] rounded-[2.5rem] overflow-hidden border border-brand-border shadow-sm z-0">
      <MapContainer 
        center={mapCenter as [number, number]} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {points.map((point, idx) => (
          <Marker key={idx} position={[point.lat, point.lng]}>
            <Popup>
              <div className="p-1">
                <h4 className="font-serif font-bold text-brand-heading m-0">{point.name}</h4>
                {point.description && <p className="text-xs text-brand-text mb-0 mt-1">{point.description}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
