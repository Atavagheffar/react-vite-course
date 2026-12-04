import React, { useEffect, useState } from "react";
import { apiproducts } from "../services/configs";

const Products = () => {
  //   console.log(apiproducts);
  const [errorshow, setErrorshow] = useState("");
  const [products, setProducts] = useState([]);
  useEffect(() => {
    // const fetchdata = async () => {
    //   const res = await apiproducts.get("/products");
    //   console.log(res);
    // };
    const fetchdata = async () => {
      try {
        const res = await apiproducts.get("/products");
        console.log("res", res);
        setProducts(res);
      } catch (error) {
        // console.log(error.message);
        setErrorshow(error.message);
      }
    };
    fetchdata();
  }, []);

  return (
    <div>
      Products
      <ul>
        {products.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
      {!!errorshow && <p>{errorshow}</p>}
    </div>
  );
};

export default Products;
