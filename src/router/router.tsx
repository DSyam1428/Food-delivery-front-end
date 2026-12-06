import { createBrowserRouter, Route, Routes } from "react-router";
import App from "../App";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "home",
                element: <div>Home</div>
            }, 
            {
                path: "Menu",
                element: <div>Menu</div>
            }
        ]
    }
]);

export default router;