export default interface IToast {
  message: string;
  show: boolean;
  attShow?: (value:boolean)=> void;
  duration?: 3000 | 5000 | 7000 | 10000;
  position: "top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right" | "bottom-center";
  type?: "success" | "error" | "info";
}
