import React, { useEffect, useState } from "react";
// import { apiproducts } from "../services/configs";
import { useProducts } from "../context/Productcontext";
import Card from "../components/Card";
import styles from "../css/products.module.css";
import Loading from "../components/Loading";
import { categorydata, searchdata } from "../Myfunctions";
import { useSearchParams } from "react-router-dom";

const Products = () => {
  const data = useProducts();
  // console.log("data.products", data.products);
  // ------------------------------------------------
  // const [search, setSearch] = useState("");
  // const [searchfilter, setSearchFilter] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get("search") || "");

  const [searchfilter, setSearchFilter] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
  });
  const [showproducts, setShowproducts] = useState([]);
  // ------------------------------------------------
  const searchHandeler = () => {
    // console.log("search:", search);
    setSearchFilter({ ...searchfilter, search });
  };
  const categoryHandeler = (event) => {
    if (!search) {
      setSearch("");
      setSearchFilter({ ...searchfilter, search });
    }

    let category = event.target.innerText.toLowerCase().trim();
    if (category == "all") {
      category = "";
    }
    setSearchFilter({ ...searchfilter, category });
    // console.log(searchfilter);
  };
  useEffect(() => {
    const searchp = searchParams.get("search");
    const categoryp = searchParams.get("category");

    console.log("searchp:", searchp);
    console.log("categoryp:", categoryp);
    // setSearchParams(searchfilter);
    const params = {};
    if (searchfilter.search) {
      params.search = searchfilter.search;
    }
    if (searchfilter.category) {
      params.category = searchfilter.category;
    }
    setSearchParams(params);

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
          onChange={(e) => {
            const value = e.target.value.toLowerCase().trim();
            setSearch(value);
            // console.log("Input value:", value);
            if (value === "") {
              setSearchFilter((prev) => ({
                // prev = akharin meghdare state
                ...prev, // copy krdn data ee prev dar ye object jadid ba hefz category hash
                search: "",
              }));
              // console.log("Search filter cleared!");
            }
          }}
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
