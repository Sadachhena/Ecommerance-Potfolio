import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import Banner from "../Banner/Banner";
import Product from "../Product/Product";
import Cart from "../Cart/Cart";
import { pData } from "../Product/ProductData";

const Home = () => {

  //  Layout se state le rahe ho
  const { cart, setcart } = useOutletContext();

  const [cartItems, setCartItems] = useState([]);

  //  Add to Cart (proper logic)
  const AddtoCart = (item) => {
    const exists = cartItems.find((i) => i.id === item.id);

    if (exists) {
      const updated = cartItems.map((i) =>
        i.id === item.id ? { ...i, qty: i.qty + 1 } : i
      );
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { ...item, qty: 1 }]);
    }
  };

  return (
    <div className="bg-white dark:bg-black text-black dark:text-white p-10 min-h-screen">

      <Banner />

    
      <Product pData={pData} AddtoCart={AddtoCart} />

   
      <Cart 
        isCartOpen={cart}
        setIsCartOpen={setcart}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

    </div>
  );
};

export default Home;