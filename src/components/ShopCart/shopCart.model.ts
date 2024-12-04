import React from "react";
import { useShopCart } from "../../contexts/shopCartContext/useShopCart";
import { OrderService } from "../../services/order";
import { useToast } from "../ui/toast/context/Toast/useToast";
import { useNavigate } from "react-router-dom";

interface IShopCart {
  show: boolean;
}
export const useShopCartModel = ({ show }: IShopCart) => {
  const navigate = useNavigate();
  const [total, setTotal] = React.useState<number>(0);
  const { setProducts, products } = useShopCart();
  const { toast } = useToast();
  const { closeShopCart } = useShopCart();

  React.useEffect(() => {
    setTotal(products.reduce((acc, { price }) => acc + price * 1, 0));
  }, [products]);

  const removeProduct = (id: number) => {
    const newProducts = products.filter((product) => product.id !== id);
    setProducts([...newProducts]);
    localStorage.setItem("products", JSON.stringify(newProducts));
    return;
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
        duration: 3000,
      });
      setTimeout(() => {
        localStorage.removeItem("products");
        navigate("/checkout");
      }, 2000);
      return;
    } catch (error: any) {
      if (error.status === 401) {
        toast({
          show: true,
          type: "error",
          message: "Você não está logado, faça login!",
          position: "top-right",
          duration: 3000,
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

  return {
    total,
    removeProduct,
    createOrder,
    closeShopCart,
    slideIn,
    slideOut,
    products,
    show,
  };
};
