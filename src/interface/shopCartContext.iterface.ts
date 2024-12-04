import { IPorducts } from "./product.interface";

export interface IShopCartContext {
    closeShopCart: () => void,
    showShopCart: () => void,
    products: IPorducts[],
    setProducts: React.Dispatch<React.SetStateAction<IPorducts[]>>
    openShopCart: boolean
}