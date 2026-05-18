import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin } from 'lucide-react';

// Fix for default marker icon in leaflet using react
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapLocationPickerProps {
  onLocationSelect: (address: string) => void;
  onCancel: () => void;
}

function LocationMarker({ position, setPosition }: { position: [number, number] | null, setPosition: (pos: [number, number]) => void }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function MapLocationPicker({ onLocationSelect, onCancel }: MapLocationPickerProps) {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [loading, setLoading] = useState(false);

  // Get current location on mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        (err) => {
          console.warn("Geolocation error:", err);
          // Default to Jakarta if error
          setPosition([-6.200000, 106.816666]);
        }
      );
    } else {
      // Default to Jakarta if no geolocation
      setPosition([-6.200000, 106.816666]);
    }
  }, []);

  const handleConfirm = async () => {
    if (!position) return;
    setLoading(true);
    
    try {
      // Reverse geocoding using Nominatim (OpenStreetMap)
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${position[0]}&lon=${position[1]}`);
      const data = await res.json();
      
      const address = data.display_name || `Titik Peta (${position[0].toFixed(4)}, ${position[1].toFixed(4)})`;
      
      // We will shorten the address to keep it clean, maybe just the first 2-3 significant parts
      const parts = address.split(', ');
      const shortAddress = parts.slice(0, 3).join(', ');

      onLocationSelect(shortAddress);
    } catch (error) {
       onLocationSelect(`Titik Peta (${position[0].toFixed(4)}, ${position[1].toFixed(4)})`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full h-[500px]">
      <div className="flex-1 rounded-xl overflow-hidden mb-4 border border-gray-200">
        {position ? (
          <MapContainer center={position} zoom={15} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker position={position} setPosition={setPosition} />
          </MapContainer>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-3">
         <button 
           onClick={onCancel}
           className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold flex-1 active:scale-95 transition-transform"
         >
           Tutup
         </button>
         <button 
           onClick={handleConfirm}
           disabled={!position || loading}
           className="px-6 py-3 bg-primary text-white rounded-xl font-semibold flex-1 flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95 transition-transform"
         >
           {loading ? 'Memuat...' : (
             <>
               <MapPin className="w-5 h-5" />
               Konfirmasi Titik
             </>
           )}
         </button>
      </div>
    </div>
  );
}
