import React, { useEffect, useState } from "react";
// import { apiproducts } from "../services/configs";
import { useProducts } from "../context/Productcontext";
import Card from "../components/Card";
import styles from "../css/products.module.css";
import Loading from "../components/Loading";
import { categorydata, searchdata } from "../Myfunctions";

const Products = () => {
  const data = useProducts();
  // console.log("data.products", data.products);
  // ------------------------------------------------
  const [search, setSearch] = useState("");
  const [searchfilter, setSearchFilter] = useState({});
  const [showproducts, setShowproducts] = useState([]);
  // ------------------------------------------------
  const searchHandeler = () => {
    // console.log("search:", search);
    setSearchFilter({ ...searchfilter, search });
  };
  const categoryHandeler = (event) => {
    const category = event.target.innerText.toLowerCase().trim();
    setSearchFilter({ ...searchfilter, category });
    // console.log(searchfilter);
  };
  useEffect(() => {
    setShowproducts(data.products);
    let x = searchdata(data.products, searchfilter.search);
    x = categorydata(x, searchfilter.category);
    setShowproducts(x);
    console.log(x);

    // console.log("searchfilter", searchfilter);
    // console.log("temp", temp);
  }, [data, searchfilter]);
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
        {!!data.errorshow && (
          <>
            <p>خطا در ارتباط با سرور </p>
            <br />
            <p>{errorshow}</p>
          </>
        )}
        {data.products.length == 0 && !data.errorshow && <Loading />}

        {showproducts.map((item) => (
          <Card key={item.id} data={item} />
        ))}
      </div>
    </>
  );
};

export default Products;
