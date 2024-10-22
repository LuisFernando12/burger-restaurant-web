import { RouterProvider } from "react-router-dom";
import router from "./routes";
import { ToastProvider } from "./context/Toast/toast.provider";

function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router}/>
    </ToastProvider>
  );
}

export default App;
