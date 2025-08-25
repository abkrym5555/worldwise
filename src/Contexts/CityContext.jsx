import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

const CityContext = createContext(null);

const initailState = {
  cities: [],
  isLoding: false,
  currentCity: {},
  error: "",
};

function reducer(state, dispatch) {
  const { type, payload } = dispatch;
  switch (type) {
    case "loading":
      return { ...state, isLoding: true };
    case "cities/load":
      return {
        ...state,
        cities: payload,
        isLoding: false,
      };

    case "city/loaded":
      return { ...state, isLoding: false, currentCity: payload };

    case "city/created":
      return {
        ...state,
        isLoding: false,
        currentCity: payload,
        cities: [...state.cities, payload],
      };

    case "city/delete":
      return {
        ...state,
        isLoding: false,
        cities: state.cities.filter((city) => city.id !== payload),
        currentCity: {},
      };
    case "rejected":
      return { ...state, isLoding: false, error: payload };

    default:
      throw new Error("unknown action");
  }
}

function CityProvider({ children }) {
  /*__________states__________*/

  const [{ cities, isLoding, currentCity }, dispatch] = useReducer(
    reducer,
    initailState
  );

  /*_________handlers_________*/
  async function getCity(id) {
    if (+id === currentCity.id) return;
    dispatch({ type: "loading" });
    try {
      const res = await fetch(`http://localhost:9000/cities/${id}`);
      if (!res.ok) throw new Error("can not fetch data$^$^%&$%$^&%$&");

      const data = await res.json();

      dispatch({ type: "city/loaded", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: "can not get the city" });
    }
  }

  async function creatCity(newCity) {
    dispatch({ type: "loading" });
    try {
      const res = await fetch(`http://localhost:9000/cities/`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();
      dispatch({ type: "city/created", payload: data });
    } catch (error) {
      dispatch({ type: "rejected", payload: "can not creat the city..." });
    }
  }

  async function deleteCity(id) {
    dispatch({ type: "loading" });
    try {
      await fetch(`http://localhost:9000/cities/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: "city/delete", payload: id });
    } catch (error) {
      dispatch({ type: "rejected", payload: "can not delete the city" });
    }
  }
  /*_________renders_________*/
  useEffect(() => {
    async function getData() {
      dispatch({ type: "loading" });
      try {
        const res = await fetch("http://localhost:9000/cities");
        if (!res.ok) throw new Error("can not fetch data$^$^%&$%$^&%$&");

        const data = await res.json();
        dispatch({ type: "cities/load", payload: data });
      } catch (error) {
        dispatch({ type: "rejected", payload: "can not fetch the data" });
      }
    }
    getData();
  }, []);

  return (
    <CityContext.Provider
      value={{ cities, isLoding, currentCity, getCity, creatCity, deleteCity }}
    >
      {children}
    </CityContext.Provider>
  );
}

function useCityContext() {
  const context = useContext(CityContext);
  return context;
}

export { CityProvider, useCityContext };
