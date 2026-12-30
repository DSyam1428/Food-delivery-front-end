
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface toastTypes {
    status: "success" | "error" | "info" | "warning";
    message: string;
    position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
    time?: number;
    gravity?: "top" | "bottom";
}

const Toast = (toastProps: toastTypes) => {

    const { status, message, position = "top-right", time = 3000, gravity = "top" } = toastProps;
    const toastOptions = {
        position,
        autoClose: time,
        newestOnTop: gravity === "top",
        theme: "colored",
        title: message,
        status: status
    };

    const showToast = () => {
        switch (status) {
            case "success":
                toast.success(message, toastOptions);
                break;
            case "error":
                toast.error(message, toastOptions);
                break;
            case "info":
                toast.info(message, toastOptions);
                break;
            case "warning":
                toast.warning(message, toastOptions);
                break;
            default:
                toast(message, toastOptions);
        }
    };

    showToast();

  return <ToastContainer {...toastOptions} />;
};

export default Toast;