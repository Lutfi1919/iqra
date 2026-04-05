import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Templates from "../Template";
import Surat from "../pages/surat";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Templates />,
        children: [
            { path: "/", element: <App /> },
            { path: "/surat/:suratId", element: <Surat /> },
        ]
    }
]);