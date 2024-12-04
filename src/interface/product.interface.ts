import { IAddProduct } from "./addProduct.interface";

export interface IPorducts extends Omit<IAddProduct, "close"> {
    quantity: number;
  }