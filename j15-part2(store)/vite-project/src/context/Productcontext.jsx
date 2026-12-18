import React, { createContext, useContext, useState } from "react";
// ----------------------------------------------
import { apiproducts } from "../services/configs";
import { useEffect } from "react";
// ----------------------------------------------

const productcontext = createContext();

const ProductProvider = ({ children }) => {
  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await apiproducts.get("/products");
        // console.log("res", res);
        setProducts(res);
      } catch (error) {
        setErrorshow(error.message);
      }
    };
    fetchdata();
  }, []);

  //   -----------------------------------
  const [errorshow, setErrorshow] = useState("");
  const [products, setProducts] = useState([]);
  //   -----------------------------------

  return (
    <productcontext.Provider value={{ products, errorshow }}>
      {children}
    </productcontext.Provider>
  );
};

// ----------------------------------- my custom hook
const useProducts = () => {
  const x = useContext(productcontext);
  return x;
};
// -----------------------------------
export default ProductProvider;
export { useProducts };
