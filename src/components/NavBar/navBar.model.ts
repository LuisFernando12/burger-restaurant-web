import React from "react";
import { useNavigate } from "react-router-dom";
import { INavBar } from "../../interface/navBar.interface";
import { useToast } from "../ui/toast/context/Toast/useToast";

export const useNavBar = ({ hiddenMenus }: INavBar) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const { toast } = useToast();

  const openLogin = () => {
    // const token = localStorage.getItem("access_token");
    // if (!token) {
    //   navigate("/login");
    //   return;
    // }
    // toast({
    //   message: "Usuário logado",
    //   show: true,
    //   type: "info",
    //   duration: 3000,
    //   position: "top-right",
    // });
    navigate("/login");
    return;
  };

  // const showShopCart = (
  //   event: React.MouseEvent<HTMLButtonElement, MouseEvent> | MouseEvent
  // ) => {
  //   const target = event.target as HTMLElement;
  //   const boxShopCart = document.querySelector("#box-shop-cart");
  //   if (
  //     target.id !== "box-shop-cart" &&
  //     !target.classList.contains("shop-cart-button") &&
  //     !boxShopCart?.contains(target)
  //   ) {
  //     console.log("click fora");
  //     setIsOpen(false);
  //     return;
  //   }
  //   setIsOpen(true);
  // };

  // React.useEffect(() => {
  //   if (isOpen) {
  //     document.addEventListener("click", (e) => showShopCart(e));
  //   } else {
  //     console.log("remove event");
  //     document.removeEventListener("click", (e) => showShopCart(e));
  //   }
  //   return () => document.removeEventListener("click", (e) => showShopCart(e));
  // }, [isOpen]);

  return {
    hiddenMenus,
    isOpen,
    setIsOpen,
    openLogin,
    // showShopCart,
    navigate,
  };
};
