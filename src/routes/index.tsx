import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Desserts from "../pages/Desserts";
import Burgers from "../pages/Burgers";
import Error from "../pages/Error";
import Checkout from "../pages/Checkout ";
import Login from "../pages/Login";
import Drinks from "../pages/Drinks";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home/>
    },
    {
        path: "/desserts",
        element: <Desserts/>
    },
    {
        path: "/burgers",
        element: <Burgers/>
    },
    {
        path: "/drinks",
        element: <Drinks/>
    },
    {
        path: "/checkout",
        element: <Checkout/>
    },
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "*",
        element: <Error/>
    }
]);

export default router;