import { RouterProvider } from "react-router-dom";
import router from "./routes";
import { ToastProvider } from "./components/ui/toast/context/Toast/toast.provider";
import { ShopCartProvider } from "./contexts/shopCartContext/shopCart.provider";




function App() {
  return (
    <ToastProvider>
      <ShopCartProvider> 
        <RouterProvider router={router}/>
      </ShopCartProvider>
    </ToastProvider>
  );
}

export default App;
