import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Navigate } from "react-router-dom";
// ********************************************
import Page404 from "./pages/Page404";
import Products from "./pages/Products";
import Detailsproducts from "./pages/Detailsproducts";

function App() {
  return (
    <div>
      <Routes>
        <Route path="" element={<Navigate to="/Products" />} />
        <Route path="/home" element={<Navigate to="/Products" />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<Detailsproducts />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
    </div>
  );
}

export default App;
