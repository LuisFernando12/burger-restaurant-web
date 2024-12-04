import React from "react";
import {
  MdAddCircleOutline,
  MdAddShoppingCart,
  MdRemoveCircleOutline,
} from "react-icons/md";
import { IAddProduct } from "../../interface/addProduct.interface";
import { useShopCart } from "../../contexts/shopCartContext/useShopCart";


const AddProduct: React.FC<IAddProduct> = ({ id, name, price, image, close}) => {
  const [quantity, setQuantity] = React.useState<number>(1);
  const {products, setProducts} = useShopCart();
  const addProductInCart = () => {
    const product = {
      id: id,
      name: name,
      price: price,
      image: image,
      quantity: quantity,
    };
    setProducts([...products, product]);
    const productList = JSON.parse(localStorage.getItem("products") || "[]");
    if (productList) {
      productList.push(product);
      localStorage.setItem("products", JSON.stringify(productList));
    } else{
      localStorage.setItem("products", JSON.stringify([product]));
    }
    close(true)
    return
  };
  return (
    <div className="fixed bottom-0 z-50 w-full bg-white h-20 rounded-t-lg  flex items-center justify-center shadow-[0_-10px_15px_0_rgba(0,0,0,0.1)]">
      <div className="w-2/4 gap-10 justify-center items-center px-5 flex ">
        <div className="h-16 justify-center items-center flex gap-10">
          <img src={image} alt="Burger" className=" w-16 h-16" />
          <span>{name}</span>
        </div>
        <div className="flex flex-col gap-2 w-8 h-full">
          <button onClick={() => setQuantity(quantity + 1)}>
            <MdAddCircleOutline size={20} />
          </button>
          <button onClick={() => setQuantity(quantity - 1)}>
            <MdRemoveCircleOutline size={20} />
          </button>
        </div>
        <div>
          <span>{quantity}</span>
        </div>
        <div>
          <span>
            {Intl.NumberFormat("pt-br", {
              style: "currency",
              currency: "BRL",
            }).format(price)}
          </span>
        </div>
        <button className="w-16 h-12 bg-secondary rounded-md flex justify-center items-center cursor-pointer" onClick={()=> addProductInCart()}>
          <MdAddShoppingCart size={26} />
        </button>
      </div>
    </div>
  );
};

export default AddProduct;
