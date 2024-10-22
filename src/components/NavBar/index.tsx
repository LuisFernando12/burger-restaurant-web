import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo-mouse-burger.png";
import { MdShoppingCart, MdAccountCircle } from "react-icons/md";
import ShopCart from "../ShopCart";
import React from "react";

interface INavBar{
  hiddenMenus?: boolean;
}
const NavBar: React.FC<INavBar> = (props: INavBar) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const showShopCart = (event:React.MouseEvent<HTMLButtonElement, MouseEvent>| MouseEvent) => {
    
    const target = event.target as HTMLElement;
    const boxShopCart =  document.querySelector('#box-shop-cart');
    
    if(target.id !== 'box-shop-cart' && !target.classList.contains('shop-cart-button') && !boxShopCart?.contains(target)){
        console.log('aaaaa');
        setIsOpen(false);
        return;
      }
      setIsOpen(true);
    
  }
  
  React.useEffect(()=> {
    if(isOpen){
        document.addEventListener("click", (e)=> showShopCart(e) )
    }else {
      document.removeEventListener("click",(e)=> showShopCart(e))
    }
    
    return () => {
      document.removeEventListener("click", (e)=> showShopCart(e))
    }
  }, [isOpen]);

  return (
    <>
      <nav className="bg-red-700 h-16 w-full flex flex-row justify-between rounded-b-xl fixed z-[80]">
        <div>
          <img src={logo} alt="Logo" title="logo" className="w-20 h-20 cursor-pointer" onClick={() => navigate("/")} />
        </div>
        <div className={`${props.hiddenMenus? 'hidden': 'flex'} h-full w-40  flex-row items-center justify-evenly`}>
          <button className="w-12 h-12 shop-cart-button rounded-full active:bg-red-900 flex justify-center items-center" onClick={showShopCart}>
            <MdShoppingCart color="#FFFF" className="shop-cart-button" size={30} />
          </button>
          <button className="w-12 h-12  rounded-full active:bg-red-900 flex justify-center items-center">
            <MdAccountCircle color="#FFFF" size={30} onClick={()=> navigate("/login")} />
          </button>
        </div>
      </nav>
      <ShopCart show={isOpen} />
    </> 
  );
}

export default NavBar;
