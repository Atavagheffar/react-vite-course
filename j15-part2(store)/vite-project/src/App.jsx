import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Navigate } from "react-router-dom";
// ********************************************
import Page404 from "./pages/Page404";
import Products from "./pages/Products";
import Detailsproducts from "./pages/Detailsproducts";
import ProductProvider from "./context/Productcontext";

function App() {
  return (
    <ProductProvider>
      <Routes>
        <Route path="" element={<Navigate to="/Products" />} />
        <Route path="/home" element={<Navigate to="/Products" />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<Detailsproducts />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
    </ProductProvider>
  );
}

export default App;
