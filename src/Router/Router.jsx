import { createBrowserRouter } from "react-router";

export const Router=createBrowserRouter([
    {
        path:"/",
        element: <p>home</p>,
        errorElement: <p>error</p>
    }
])