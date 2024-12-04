import React from "react";
import { useNavBar } from "./navBar.model";
import { MdShoppingCart, MdAccountCircle } from "react-icons/md";
import logo from "../../assets/logo-mouse-burger.png";
import ShopCart from "../ShopCart";

type NavBarProps = ReturnType<typeof useNavBar>;
const NavBarView: React.FC<NavBarProps> = ({
  openLogin,
  navigate,
  showShopCart,
  hiddenMenus,
  openShopCart
}) => {
  return (
    <>
      <nav className="bg-red-700 h-16 w-full flex flex-row justify-between rounded-b-xl fixed z-[80]">
        <div>
          <img
            src={logo}
            alt="Logo"
            title="logo"
            className="w-20 h-20 cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>
        <div
          className={`${
            hiddenMenus ? "hidden" : "flex"
          } h-full w-40  flex-row items-center justify-evenly`}
        >
          <button
            className="w-12 h-12 shop-cart-button rounded-full active:bg-red-900 flex justify-center items-center"
            onClick={() => showShopCart()}
            aria-label="Abrir carrinho de compras"
          >
            <MdShoppingCart
              color="#FFFF"
              className="shop-cart-button"
              size={30}
            />
          </button>
          <button className="w-12 h-12  rounded-full active:bg-red-900 flex justify-center items-center">
            <MdAccountCircle color="#FFFF" size={30} onClick={openLogin} />
          </button>
        </div>
      </nav>
      <ShopCart
        show={openShopCart}
      />    
    </>
  );
};

export default NavBarView;
