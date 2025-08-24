import { useCityContext } from "../../Contexts/CityContext";

import CityItem from "../CityItem/CityItem";
import Message from "../Messagae/Message";
import styles from "./CityList.module.css";
import Spinner from "../Spinner/Spinner";

function CityList() {
  const { isLoding, cities } = useCityContext();

  if (isLoding) return <Spinner />;
  if (!cities.length)
    return <Message message={"Add your first city by clicking on the map"} />;

  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  );
}

export default CityList;
