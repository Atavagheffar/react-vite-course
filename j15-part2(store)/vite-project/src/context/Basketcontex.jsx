import React, { children, useContext, useReducer } from "react";
import { createContext } from "react";

const basketContext = createContext();

const initialArg = {
  listBasket: [],
  countall: 0,
  total: 0,
  statebasket: false,
};
const reducer = (state, action) => {};

const Basketprovider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialArg);
  return (
    <basketContext.Provider value={{ state, dispatch }}>
      {children}
    </basketContext.Provider>
  );
};
// -----------------------------------
const useBasket = () => {
  const x = useContext(basketContext);
  //   console.log(x);
  return x;
};
// -----------------------------------
export default Basketprovider;
export { useBasket };
