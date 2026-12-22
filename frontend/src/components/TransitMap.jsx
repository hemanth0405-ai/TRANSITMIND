
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Popup
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'
import { vehicles } from '../data/vehicles'

function TransitMap({ vehicles }) {

  const center = [17.6868, 83.2185]

  // Sample vehicle locations around Visakhapatnam
  

  const route = vehicles.map(vehicle => vehicle.position)

  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{
        height: '400px',
        width: '100%',
        borderRadius: '10px'
      }}
    >

      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Route line */}
      <Polyline
        positions={route}
        pathOptions={{
          color: '#a855f7',
          weight: 5
        }}
      />

      {/* Vehicle markers */}
      {vehicles.map(vehicle => (
        <CircleMarker
          key={vehicle.id}
          center={vehicle.position}
          radius={9}
          pathOptions={{
            color: '#ffffff',
            fillColor:
              vehicle.status === 'Delayed'
                ? '#ef4444'
                : '#22c55e',
            fillOpacity: 1,
            weight: 2
          }}
        >
          <Popup>
            <strong>{vehicle.name}</strong>
            <br />
            Status: {vehicle.status}
          </Popup>
        </CircleMarker>
      ))}

    </MapContainer>
  )
}

export default TransitMap
