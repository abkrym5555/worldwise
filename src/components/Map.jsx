import { useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";

function Map() {
  const [searchParams, setSearchParame] = useSearchParams();
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  console.log(searchParams);

  return (
    <div className={styles.mapContainer}>
      <p>{lat}</p>
      <p>{lng}</p>
    </div>
  );
}

export default Map;
