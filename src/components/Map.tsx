import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Report } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ThumbsUp, MapPin } from 'lucide-react';

// Fix for default marker icon
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
  reports: Report[];
  onUpvote: (id: string) => void;
  onSelectLocation?: (lat: number, lng: number) => void;
  selectable?: boolean;
}

function LocationMarker({ onSelect }: { onSelect: (lat: number, lng: number) => void }) {
  const [position, setPosition] = useState<L.LatLng | null>(null);
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onSelect(e.latlng.lat, e.latlng.lng);
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>Report Location Selected</Popup>
    </Marker>
  );
}

export const Map = ({ reports, onUpvote, onSelectLocation, selectable = false }: MapProps) => {
  const center: [number, number] = [9.1066, 7.4116]; // Gwarinpa Center

  return (
    <div className="h-[400px] w-full rounded-lg overflow-hidden border border-border shadow-sm">
      <MapContainer center={center} zoom={14} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {reports.map((report) => (
          <Marker key={report.id} position={[report.lat, report.lng]}>
            <Popup>
              <div className="w-64 space-y-2">
                <div className="flex justify-between items-start">
                  <Badge variant={report.status === 'Resolved' ? 'default' : 'secondary'}>
                    {report.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-bold text-sm flex items-center gap-1">
                   <MapPin className="w-3 h-3 text-primary" /> {report.locationName}
                </h3>
                <p className="text-sm line-clamp-2">{report.description}</p>
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="text-xs font-medium">{report.category}</span>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-7 px-2"
                    onClick={() => onUpvote(report.id)}
                  >
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    {report.upvotes}
                  </Button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {selectable && onSelectLocation && (
          <LocationMarker onSelect={onSelectLocation} />
        )}
      </MapContainer>
    </div>
  );
};
