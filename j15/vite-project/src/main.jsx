import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import axios, { Axios } from "axios";

axios.interceptors.request.use((res) => {
  res.headers.Authorization = "atttta token";
  console.log(res);
  return res;
});
axios.interceptors.response.use((res) => {
  console.log(res);
  return res;
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
