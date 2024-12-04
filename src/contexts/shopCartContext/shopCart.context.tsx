import React from "react";
import { IShopCartContext } from "../../interface/shopCartContext.iterface";

export const ShopCartContext = React.createContext<IShopCartContext | undefined >(undefined);