import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { useEffect, useState } from "react";
import { useCityContext } from "../../Contexts/CityContext";

function Map() {
  const [searchParams] = useSearchParams();
  const [mapPosition, setmapPosition] = useState([53.505, -0.09]);
  const { cities } = useCityContext();

  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  useEffect(
    function () {
      if (lat && lng) {
        setmapPosition([lat, lng]);
      }
    },
    [lat, lng]
  );

  return (
    <div className={styles.mapContainer}>
      <MapContainer
        className={styles.map}
        center={mapPosition}
        zoom={6}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            key={city.id}
            position={[city.position.lat, city.position.lng]}
          >
            <Popup>
              <span>{city.emoji}</span> <span>{city.cityName}</span>
            </Popup>
          </Marker>
        ))}
        <LocationMarker position={mapPosition} />
        <ClickOnMap />
      </MapContainer>
    </div>
  );
}

function LocationMarker({ position, duration = 1000 }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(position, map.getZoom(), {
      duration: duration / 1000,
      easeLinearity: 0.1,
    });
  }, [map, position, duration]);

  return null;
}

function ClickOnMap() {
  const navigate = useNavigate();
  useMapEvents({
    click: (e) => {
      navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
    },
  });
}
export default Map;
