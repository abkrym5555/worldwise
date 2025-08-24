import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";

// _______________import components________________
import Homepage from "./Pages/HomePage";
import Product from "./Pages/Product";
import Pricing from "./Pages/Pricing";
import PageNotFound from "./Pages/PageNotFound";
import Login from "./Pages/Login";
import AppLayout from "./pages/AppLayout";
import CityList from "./components/CityList";
import City from "./components/City";
import CountryList from "./components/CountryList";
import Form from "./components/Form";

function App() {
  /*__________states__________*/
  const [cities, setCities] = useState([]);
  const [isLoding, setisLoding] = useState(false);

  /*_________handlers_________*/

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
    <BrowserRouter>
      <Routes>
        <Route index element={<Homepage />} />
        <Route path="product" element={<Product />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="login" element={<Login />} />
        <Route path="app" element={<AppLayout />}>
          <Route
            index
            element={<CityList cities={cities} isLoding={isLoding} />}
          />
          <Route
            path="cities"
            element={<CityList cities={cities} isLoding={isLoding} />}
          />
          <Route path="cities/:id" element={<City />} />
          <Route
            path="country"
            element={<CountryList cities={cities} isLoding={isLoding} />}
          />
          <Route path="form" element={<Form />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
