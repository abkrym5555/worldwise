import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CityProvider } from "./Contexts/CityContext";
import { AuthProividerContext } from "./Contexts/FakeAuthContext";
import { lazy, Suspense } from "react";

// _______________import components________________
// import Homepage from "./pages/HomePage/Homepage";
// import Product from "./pages/Product/Product";
// import Pricing from "./Pages/Pricing";
// import PageNotFound from "./pages/PageNotFound/PageNotFound";
// import Login from "./pages/Login/Login";
// import AppLayout from "./pages/AppLayout/AppLayout";

const Homepage = lazy(() => import("./pages/HomePage/Homepage"));
const Product = lazy(() => import("./pages/Product/Product"));
const Pricing = lazy(() => import("./Pages/Pricing"));
const PageNotFound = lazy(() => import("./pages/PageNotFound/PageNotFound"));
const Login = lazy(() => import("./pages/Login/Login"));
const AppLayout = lazy(() => import("./pages/AppLayout/AppLayout"));

import CityList from "./components/CityList/CityList";
import City from "./components/City/City";
import CountryList from "./components/CountyList/CountryList";
import Form from "./components/Form/Form";
import ProtuctedRoute from "./pages/ProtuctedRoute";
import SpinnerFullPage from "./components/SpinnerFullPage/SpinnerFullPage";

function App() {
  return (
    <AuthProividerContext>
      <CityProvider>
        <BrowserRouter>
          <Suspense fallback={<SpinnerFullPage />}>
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
          </Suspense>
        </BrowserRouter>
      </CityProvider>
    </AuthProividerContext>
  );
}

export default App;
