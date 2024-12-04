import React from "react";
import { ShopCartContext } from "./shopCart.context";
import { IShopCartProvider } from "../../interface/shopCartProvider.interface";
import { IPorducts } from "../../interface/product.interface";

export const ShopCartProvider: React.FC<IShopCartProvider> = ({ children }) => {
  const [openShopCart, setOpenShopCart] = React.useState<boolean>(false);
  const [products, setProducts] = React.useState<IPorducts[]>([]);

  React.useEffect(()=> {
      const productList = JSON.parse(localStorage.getItem("products") || "[]");
      setProducts(productList);
  },[]);
  

  const showShopCart = () => {
    setOpenShopCart(true);
  }    
  const closeShopCart = () => {
    setOpenShopCart(false);
  };


  return (
    <ShopCartContext.Provider
      value={{
        closeShopCart,
        showShopCart,
        products,
        setProducts,
        openShopCart
      }}
    >
      {children}
    </ShopCartContext.Provider>
  );
};


