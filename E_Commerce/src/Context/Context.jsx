import { createContext, useContext, useState } from "react";

// 1️⃣ Create Context
const MyContext = createContext();

// 2️⃣ Create Provider
export const MyProvider = ({ children }) => {
  const [Cart,setCart] = useState([]);
  const [Love,setLove] = useState([]);
  const [Counter,setCounter] =useState({MOB05636:5,OB05636:9})
  const [BrandName,setBrandName]=useState(null)
  const value={
    Counter,
    Cart,
    Love,
    BrandName,
    setCart,
    setCounter,
    setLove,
    setBrandName
  }

  return (
    <MyContext.Provider value={value}>
      {children}
    </MyContext.Provider>
  );
};

// 3️⃣ Custom Hook (optional, for easier use)
export const useMyContext = () => useContext(MyContext);