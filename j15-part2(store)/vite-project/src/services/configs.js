import axios from "axios";

const apiproducts = axios.create({
  baseURL: "https://fakestoreapi.com/",
});
// const apiproducts = axios.create({ baseURL: "https://dummyjson.com/" });

apiproducts.interceptors.response.use(
  (res) => res.data, // eyne return krdn ee
  (error) => Promise.reject(error),
);

export { apiproducts };
