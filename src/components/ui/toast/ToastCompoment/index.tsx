import React from "react";

import { MdCheckCircle, MdError, MdInfo, MdWarning } from "react-icons/md";
import If from "../../../../utils/if";
import IToast from "../../interface/toast.interface";


enum BorderColors {
  success = "border-success",
  error = "border-error",
  info = "border-info",
  warning = "border-warning",
}

enum ToastPosition {
  "top-left" = "top-5 left-16",
  "top-right" = "top-5 right-16",
  "top-center" = "top-5 left-1/2",
  "bottom-left" = "bottom-5 left-16",
  "bottom-right" = "bottom-5 right-16",
  "bottom-center" = "bottom-5 left-1/2",
}

const ToastComponent: React.FC<IToast> = ({
  message,
  show,
  duration,
  attShow,
  position,
  type,
}: IToast) => {
  const imageType = {
    success: <MdCheckCircle size={25} color="#07bc0c" />,
    error: <MdError size={25} color="#e74c3c" />,
    info: <MdInfo size={25} color="#3498db" />,
    warning: <MdWarning size={25} color="#f1c40f" />,
  };


  const [showToastState, setShowToastState] = React.useState<boolean>();

  const onClose = () => {
    setShowToastState(false);
    if(attShow){
      setTimeout(()=>{
        attShow(false);
      }, (1000));
    }
  };

  React.useEffect(() => {
    document.querySelector("#root")?.children[0].classList.add("overflow-x-hidden");
    setShowToastState(show);
    if (duration) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
    return () => {
      document.querySelector("#root")?.children[0].classList.remove("overflow-x-hidden");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, show, attShow]);

  const positionDirection =  position.split("-")[1];
  const translateX = {
    "top-left": "-translate-x-[180%]",
    "bottom-left": "-translate-x-[180%]",
    "top-right": "translate-x-[200%]",
    "bottom-right": "translate-x-[200%]",
    "top-center": "-translate-y-[140%]",
    "bottom-center": "translate-y-[140%]",
  }[position];
  
  if (!show ) {
    return null;
  }
  return (
    <div
      className={`
            bg-white fixed z-[99] border-b-4 border-solid ${type && BorderColors[type]}
            ${showToastState ? positionDirection === "center" ? "translate-y-0" :"translate-x-0" : translateX }
            ${position && ToastPosition[position]}
              transition-transform transform duration-[800ms] ease-linear right-16
              w-72 h-16  rounded-lg shadow-md  flex  flex-row gap-3 px-5
          `}
    >
      <If condition={type !== undefined}>
        <div className="self-center">{type && imageType[type]}</div>
      </If>
      <p className="self-center text-black">{message}</p>
      <button className="self-start right-0.5 absolute" onClick={onClose}>
        <svg
          fill="none"
          height="22"
          viewBox="0 0 24 24"
          width="22"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            clipRule="evenodd"
            d="M16.9497 7.05028C17.3402 7.4408 17.3402 8.07397 16.9497 8.46449L8.46443 16.9498C8.07391 17.3403 7.44074 17.3403 7.05022 16.9498C6.65969 16.5592 6.65969 15.9261 7.05022 15.5356L15.5355 7.05028C15.926 6.65975 16.5592 6.65975 16.9497 7.05028Z"
            fill="#b2b2b2"
            fillRule="evenodd"
          />
          <path
            clipRule="evenodd"
            d="M7.05022 7.05028C7.44074 6.65975 8.07391 6.65975 8.46443 7.05028L16.9497 15.5356C17.3402 15.9261 17.3402 16.5592 16.9497 16.9498C16.5592 17.3403 15.926 17.3403 15.5355 16.9498L7.05022 8.46449C6.65969 8.07397 6.65969 7.4408 7.05022 7.05028Z"
            fill="#b2b2b2"
            fillRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
};

export default ToastComponent;
