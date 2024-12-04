import React from "react";
import { useShopCartModel } from "./shopCart.model";
import ShopCartView from "./view";

interface IShopCart {
  show: boolean;
}

const ShopCart = ({show}: IShopCart) => {
  const shopCartModel = useShopCartModel({show});
  return (
    <ShopCartView {...shopCartModel} />
  );
};

export default ShopCart;
