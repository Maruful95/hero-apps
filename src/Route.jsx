import "./App.css";
import { createBrowserRouter } from "react-router-dom";
import Root from "./pages/Root/Root";
import ErrorPage from "./Pages/ErrorPage/ErrorPage";
import Home from "./Pages/HomePage/Home";
import AllApps from "./Pages/AllApps/AllApps";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
      path: "*",
      element: <ErrorPage></ErrorPage>
    },
      {
        loader: ()=>fetch('apps.json'),
        path: "/",
        element: <Home></Home>,
      },
      {
        loader: ()=>fetch('apps.json'),
        path: "/Apps",
        element: <AllApps></AllApps>
      }
    ],
  },
]);
