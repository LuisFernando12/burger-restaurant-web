import React from "react";
import IToast from "../../../interface/toast.interface";
import { ToastContext } from "./toast.context";
import { IToastProvider } from "../../../interface/toastProvider.interface.";
import ToastComponent from "../../ToastCompoment";


export const ToastProvider: React.FC<IToastProvider> = ({
  children,
}: IToastProvider) => {
  const [toastsState, setToastsState] = React.useState<IToast[]>([]);
  const [removeToast, setRemoveToast] = React.useState<boolean>(false);

  const toast = (props: IToast) => {
    setToastsState((prev) => [...prev, props]);
    props.duration &&
      setTimeout(() => {
        setToastsState((prev) => prev.filter((_, index) => index !== 0));
      }, props.duration*2);
  };
  React.useEffect(() => {
    if (removeToast) {
      setToastsState((prev) => prev.filter((_, index) => index !== 0));
      setRemoveToast(false);
    }
  }, [removeToast]);
  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {toastsState.map((toast, index) => (
        <ToastComponent attShow={(value: boolean)=> setRemoveToast(!value)} key={index} {...toast} />
      ))}
    </ToastContext.Provider>
  );
};

