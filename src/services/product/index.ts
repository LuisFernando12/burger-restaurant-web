import api from "../../api";

export const ProductService = () => {
    const findProductByCategory = async (category: string) => {
        try {
            const { data: drinks } = await api.get(`/product/category/${category}`);
            return drinks;
        } catch (error) {
            throw new Error();
        }
    }

    return {
        findProductByCategory
    }
}
