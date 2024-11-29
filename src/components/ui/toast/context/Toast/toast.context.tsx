import { createContext } from "react";
import IToastContext from "../../../interface/toastContext.interface";

export const ToastContext = createContext<IToastContext | undefined>(undefined);