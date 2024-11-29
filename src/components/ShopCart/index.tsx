import React from "react";
import {
  MdOutlineArrowCircleRight,
  MdRemoveCircle,
  MdShoppingCart,
} from "react-icons/md";
import burgers from "../../assets/burgers.png";
import { useNavigate } from "react-router-dom";
import { useShopCart } from "../../hooks/shopCart";
import { OrderService } from "../../services/order";
import { useToast } from "../ui/toast/context/Toast/useToast";

interface IShopCart {
  show: boolean;
  isOpen: (value: boolean) => void;
}

const ShopCart = (props: IShopCart) => {
  const navigate = useNavigate();
  const [total, setTotal] = React.useState<number>(0);
  const [openShopCart, setOpenShopCart] = React.useState<boolean>(false);
  const { setProducts, products } = useShopCart();
  const { toast } = useToast();

  React.useEffect(() => {
    console.log("here");
    setOpenShopCart(props.show);
  }, [props.show]);

  React.useEffect(() => {
    setTotal(products.reduce((acc, product) => acc + product.price * 1, 0));
  }, [products]);

  const removeProduct = (id: number) => {
    console.log(id);
    const newProducts = products.filter((product) => product.id !== id);
    setProducts([...newProducts]);
    localStorage.setItem("products", JSON.stringify(newProducts));
    return;
  };
  const closeShopCart = () => {
    setOpenShopCart(false);
    setTimeout(() => {
      props.isOpen(false);
    }, 900);
  };
  const createOrder = async () => {
    if (products.length === 0) {
      toast({
        show: true,
        type: "error",
        message: "Adicione um produto ao carrinho!",
        position: "top-right",
      });
      return;
    }
    const orderService = OrderService();
    const productsIds = products.map((product) => product.id);
    const data = {
      productIds: productsIds,
      clientId: 1,
    };
    
    try {
      await orderService.create(data);
      toast({
        show: true,
        type: "success",
        message: "Pedido realizado com sucesso!",
        position: "top-right",
        duration: 3000
      });
      setTimeout(() => {
        navigate("/checkout");
      }, 2000)
      return;
    } catch (error: any) {
      if(error.status === 401){
        toast({
          show: true,
          type: "error",
          message: "Você não está logado, faça login!",
          position: "top-right",
          duration: 3000
        });
        setTimeout(() => {
          navigate("/login");
        }, 2000);
        return;
      }
      toast({
        show: true,
        type: "error",
        message: "Erro ao realizar pedido!",
        position: "top-right",
      });
      return;
    }
  };
  const slideIn = "translate-x-0";
  const slideOut = "translate-x-full";

  return (
    <div
      className={`
        ${openShopCart ? slideIn : slideOut}
        flex w-1/5 h-screen shadow-md fixed z-[98] bg-white  flex-col gap-y-8 self-end phone:hidden rounded-l-lg
        transition-transform transform duration-[800ms] ease-linear 
    `}
      id="box-shop-cart"
    >
      <div className="pl-3 pt-3">
        <button onClick={closeShopCart}>
          <MdOutlineArrowCircleRight size={30} className="cursor-pointer" />
        </button>
      </div>
      <div className="flex flex-row pl-7 mt-8 gap-2 items-center">
        <MdShoppingCart size={30} />
        <strong className="text-2xl">Carrinho de Compras</strong>
      </div>
      <div className="w-[95%] self-center flex flex-col gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[100%] h-28 rounded-lg bg-red-900 flex flex-row p-3"
          >
            <img src={burgers} alt="" className="w-[25%]" />
            <div className="flex flex-col w-[65%] justify-center items-center gap-y-5">
              <h2 className="text-white font-medium">{product.name}</h2>
              <p className=" self-start ml-7 text-white">
                {Intl.NumberFormat("pt-br", {
                  style: "currency",
                  currency: "BRL",
                }).format(product.price)}
              </p>
            </div>
            <button
              onClick={() => removeProduct(product.id)}
              className="self-center"
            >
              <MdRemoveCircle className="self-center" size={30} color="#fff" />
            </button>
          </div>
        ))}
      </div>
      <div className="w-[95%] self-center flex flex-col gap-3">
        <strong className="self-end mr-3">
          Total:{" "}
          {Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BRL",
          }).format(total)}
        </strong>
        <button
          onClick={createOrder}
          className="w-ful py-3 rounded-2xl text-black font-extrabold active:opacity-75 bg-secondary hover:opacity-75 transition-all duration-300 ease-in-out"
          style={{ backgroundColor: "#FBC105" }}
        >
          Finalizar Compra
        </button>
      </div>
    </div>
  );
};

export default ShopCart;
