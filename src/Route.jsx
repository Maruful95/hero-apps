import "./App.css";
import { createBrowserRouter } from "react-router-dom";
import Root from "./pages/Root/Root";
import ErrorPage from "./Pages/ErrorPage/ErrorPage";
import Home from "./Pages/HomePage/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: ()=>fetch('apps.json'),
        path: "/",
        element: <Home></Home>,
      },
    ],
  },
]);
