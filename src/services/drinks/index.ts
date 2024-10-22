import api from "../../api";

export const DrinkServices = () => {
    const getAllDrinks = async () => {
        try {
            const { data: drinks } = await api.get("/product");
            return drinks.filter((item: any) => item.category === "DRINK");
        } catch (error) {
            console.error(error);
            throw new Error();
        }
    }
    return {
        getAllDrinks: getAllDrinks()
    }
}