import api from "../../api"

const getAllBurgers = async () => {
   try {
    const {data: burgers} =  await api.get('/product');
    return burgers;
   } catch (error) {
      console.error(error);
      throw new Error();
   }
}

export {
    getAllBurgers,
}