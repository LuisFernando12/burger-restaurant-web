import React from "react";
import { ShopCartContext } from "./shopCart.context";

export const useShopCart = () => {
    const context = React.useContext(ShopCartContext);
    if (!context) {
      throw new Error("useShopCartContext must be used within a ShopCartProvider");
    }
    return context;
};