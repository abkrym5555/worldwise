import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CityProvider } from "./Contexts/CityContext";
import { AuthProividerContext } from "./Contexts/FakeAuthContext";

// _______________import components________________
import Homepage from "./pages/HomePage/Homepage";
import Product from "./pages/Product/Product";
import Pricing from "./Pages/Pricing";
import PageNotFound from "./pages/PageNotFound/PageNotFound";
import Login from "./pages/Login/Login";
import AppLayout from "./pages/AppLayout/AppLayout";
import CityList from "./components/CityList/CityList";
import City from "./components/City/City";
import CountryList from "./components/CountyList/CountryList";
import Form from "./components/Form/Form";
import ProtuctedRoute from "./pages/ProtuctedRoute";

function App() {
  return (
    <AuthProividerContext>
      <CityProvider>
        <BrowserRouter>
          <Routes>
            <Route index element={<Homepage />} />
            <Route path="product" element={<Product />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="login" element={<Login />} />
            <Route
              path="app"
              element={
                <ProtuctedRoute>
                  <AppLayout />
                </ProtuctedRoute>
              }
            >
              <Route index element={<CityList />} />
              <Route path="cities" element={<CityList />} />
              <Route path="cities/:id" element={<City />} />
              <Route path="country" element={<CountryList />} />
              <Route path="form" element={<Form />} />
            </Route>
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
      </CityProvider>
    </AuthProividerContext>
  );
}

export default App;
