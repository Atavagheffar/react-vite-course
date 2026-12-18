import React, { useState } from "react";
// import { apiproducts } from "../services/configs";
import { useProducts } from "../context/Productcontext";
import Card from "../components/Card";
import styles from "../css/products.module.css";

const Products = () => {
  const data = useProducts();
  console.log("data.products", data.products);
  // ------------------------------------------------
  const [search, setSearch] = useState("");
  const [searchfilter, setSearchFilter] = useState({});
  // ------------------------------------------------
  const searchHandeler = () => {
    // console.log("search:", search);
    setSearchFilter({ ...searchfilter, search });
    // const temp = data.products.filter((item) => item.title.include(search));
    console.log(searchfilter);
  };
  const categoryHandeler = (event) => {
    // console.log(event.target.innerText.toLowerCase().trim());
    const category = event.target.innerText.toLowerCase().trim();
    setSearchFilter({ ...searchfilter, category });
    console.log(searchfilter);
  };
  // ------------------------------------------------

  return (
    <>
      <div className={styles.dsearch}>
        <input
          type="text"
          placeholder="جستجو محصول"
          value={search}
          onChange={(e) => setSearch(e.target.value.toLowerCase().trim())}
        />
        <button onClick={searchHandeler}>جستجو</button>
      </div>
      {/* filter category */}
      <ul className={styles.category}>
        <li onClick={categoryHandeler}>all</li>
        <li onClick={categoryHandeler}>men's clothing</li>
        <li onClick={categoryHandeler}>electronics</li>
        <li onClick={categoryHandeler}>women's clothing</li>
        <li onClick={categoryHandeler}>jewelery</li>
      </ul>
      {/* ***************** */}
      <div className={styles.maincard}>
        {/* Products */}
        {!!data.errorshow && <p>{errorshow}</p>}
        {data.products.lengtا == 0 && !data.errorshow && <Loading />}

        {data.products.map((item) => (
          <Card key={item.id} data={item} />
        ))}
      </div>
    </>
  );
};

export default Products;
