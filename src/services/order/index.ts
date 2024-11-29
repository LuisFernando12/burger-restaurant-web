import api from "../../api";
// TODO: remove clientId from interface because it is not necessary in frontend and it is  necessary in backend
interface IOrder {
  productIds: number[];
  clientId: number;
}
export const OrderService = () => {
  const create = async (data: IOrder) => {
    const access_token = localStorage.getItem("access_token");
    console.log(access_token)
    const { data: order } = await api.post("/request", data,{
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });
    return order;
  };
  return {
    create,
  };
};
