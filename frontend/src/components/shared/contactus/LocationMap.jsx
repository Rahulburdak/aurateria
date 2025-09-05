import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../../css/location.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Fixed coordinates
const FIXED_POSITION = [26.942729655485923, 75.76338971633571];

const SetViewToFixedLocation = ({ position }) => {
  const map = useMap();
  React.useEffect(() => {
    map.setView(position, 13);
  }, [map, position]);
  return null;
};

const LocationMap = () => {
  return (
    <div id='loaction_container'>
      <MapContainer center={FIXED_POSITION} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <SetViewToFixedLocation position={FIXED_POSITION} />
        <Marker position={FIXED_POSITION}>
          <Popup>@Aurateria</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default LocationMap;
