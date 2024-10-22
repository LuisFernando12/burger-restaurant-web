import React from "react";
import IToast from "../../interface/toast.interface";
import { ToastContext } from "./toast.context";
import ToastComponent from "../../components/ToastCompoment";
import { IToastProvider } from "../../interface/toastProvider.interface.";


export const ToastProvider: React.FC<IToastProvider> = ({
  children,
}: IToastProvider) => {
  const [toastsState, setToastsState] = React.useState<IToast[]>([]);

  const toast = (props: IToast) => {
    setToastsState((prev) => [...prev, props]);
    props.duration &&
      setTimeout(() => {
        setToastsState((prev) => prev.filter((_, index) => index !== 0));
      }, props.duration*2);
  };
  
  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {toastsState.map((toast, index) => (
        <ToastComponent key={index} {...toast} />
      ))}
    </ToastContext.Provider>
  );
};

