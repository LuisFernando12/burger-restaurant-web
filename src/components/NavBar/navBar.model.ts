// import React from "react";
import { useNavigate } from "react-router-dom";
import { INavBar } from "../../interface/navBar.interface";
import { useShopCart } from "../../contexts/shopCartContext/useShopCart";

export const useNavBar = ({ hiddenMenus }: INavBar) => {
  const navigate = useNavigate();
  const { showShopCart, closeShopCart, openShopCart } = useShopCart();
  const openLogin = () => {
    navigate("/login");
    return;
  };
 

  return {
    navigate,
    openLogin,
    showShopCart,
    closeShopCart,
    hiddenMenus,
    openShopCart
  };
};
