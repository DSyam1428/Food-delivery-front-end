import { createBrowserRouter } from "react-router";
import Login from "../pages/login/login";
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
            },
            {
                path: "login",
                element: <Login />
            }
        ]
    }
]);

export default router;