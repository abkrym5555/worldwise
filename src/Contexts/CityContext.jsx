import { createContext, useContext, useEffect, useState } from "react";

const CityContext = createContext(null);

function CityProvider({ children }) {
  /*__________states__________*/
  const [cities, setCities] = useState([]);
  const [isLoding, setisLoding] = useState(false);
  const [currentCity, setCurrentCity] = useState({});

  /*_________handlers_________*/
  async function getCity(id) {
    try {
      setisLoding(true);
      const res = await fetch(`http://localhost:9000/cities/${id}`);
      if (!res.ok) throw new Error("can not fetch data$^$^%&$%$^&%$&");

      const data = await res.json();

      setCurrentCity(data);
    } catch (error) {
      console.error(error.message);
    } finally {
      setisLoding(false);
    }
  }
  /*_________renders_________*/
  useEffect(() => {
    async function getData() {
      try {
        setisLoding(true);
        const res = await fetch("http://localhost:9000/cities");
        if (!res.ok) throw new Error("can not fetch data$^$^%&$%$^&%$&");

        const data = await res.json();

        setCities(data);
      } catch (error) {
        console.error(error.message);
      } finally {
        setisLoding(false);
      }
    }
    getData();
  }, []);

  return (
    <CityContext.Provider value={{ cities, isLoding, currentCity, getCity }}>
      {children}
    </CityContext.Provider>
  );
}

function useCityContext() {
  const context = useContext(CityContext);
  return context;
}

export { CityProvider, useCityContext };
