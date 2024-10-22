import api from "../../api";

export const dessertService = () => {
 const  getAllDesserts= async () => {
    try {
      const { data: desserts } = await api.get("/product");
      return desserts.filter( (item: any) => item.category === "DESSERT");
    } catch (error) {
      console.error(error);
      throw new Error();
    }
  }
  return{
    getAllDesserts
  }
};
