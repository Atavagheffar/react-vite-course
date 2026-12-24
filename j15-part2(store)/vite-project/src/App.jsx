import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Navigate } from "react-router-dom";
// ********************************************
import Page404 from "./pages/Page404";
import Products from "./pages/Products";
import Detailsproducts from "./pages/Detailsproducts";
import ProductProvider from "./context/Productcontext";
import Basket from "./pages/Basket";
import Basketprovider from "./context/Basketcontex";

function App() {
  return (
    <Basketprovider>
      <ProductProvider>
        <Routes>
          <Route path="" element={<Navigate to="/Products" />} />
          <Route path="/home" element={<Navigate to="/Products" />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<Detailsproducts />} />
          <Route path="*" element={<Page404 />} />
          <Route path="/basket" element={<Basket />} />
        </Routes>
      </ProductProvider>
    </Basketprovider>
  );
}

export default App;
