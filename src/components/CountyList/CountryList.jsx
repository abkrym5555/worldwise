import CountryItem from "../CountryItem/CountryItem";
import styles from "./CountryList.module.css";
import Message from "../Messagae/Message";
import Spinner from "../Spinner/Spinner";

function CountryList({ isLoding, cities }) {
  const countries = cities.reduce((acc, city) => {
    if (!acc.map((el) => el.country).includes(city.country))
      return [...acc, { country: city.country, emoji: city.emoji }];
    else return acc;
  }, []);

  if (isLoding) return <Spinner />;
  if (!cities.length)
    return <Message message={"Add your first city by clicking on the map"} />;

  return (
    <ul className={styles.countryList}>
      {countries.map((coun) => (
        <CountryItem country={coun} />
      ))}
    </ul>
  );
}

export default CountryList;
