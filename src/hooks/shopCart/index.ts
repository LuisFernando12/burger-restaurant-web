import React  from "react";
import { IAddProduct } from "../../interface/addProduct.interface";

interface IPorducts extends Omit<IAddProduct, "close"> {
    quantity: number;
}

export const useShopCart = () => {
    const [products, setProducts] = React.useState<IPorducts[]>([]);

    React.useEffect(()=> {
        const productList = JSON.parse(localStorage.getItem("products") || "[]");
        setProducts(productList);
    },[]);
    
    return {
        products,
        setProducts
    }
}