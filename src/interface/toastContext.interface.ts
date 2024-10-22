import IToast from "./toast.interface";

export default interface IToastContext {
    toast: (props: IToast)=>void;
}