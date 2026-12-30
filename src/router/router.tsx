import { createBrowserRouter } from "react-router";
import Login from "../pages/login/login";
import Signup from "../pages/signup/signup";
import MyProfile from "../pages/myProfile/myProfile";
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
            },
            {
                path: "signup",
                element: <Signup />
            },
            {
                path: "myProfile",
                element: <MyProfile />
            },
            {
                path: "forgot-password",
                element: <div>Forgot Password</div>
            }
        ]
    }
]);

export default router;