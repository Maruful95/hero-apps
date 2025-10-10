import "./App.css";
import { createBrowserRouter } from "react-router-dom";
import Root from "./pages/Root/Root";
import ErrorPage from "./Pages/ErrorPage/ErrorPage";
import Home from "./Pages/HomePage/Home";
import AllApps from "./Pages/AllApps/AllApps";
import AppDetails from "./Pages/AppDetails";
import AppNotFound from "./Pages/ErrorPage/AppNotFound";
import MyInstallation from "./Pages/MyInstallation/MyInstallation";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        loader: () => fetch("/public/apps.json"),
        path: "/",
        element: <Home></Home>,
      },
      {
        loader: () => fetch("/public/apps.json"),
        path: "/Apps",
        element: <AllApps></AllApps>,
      },
      {
        path: "/MyInstallation",
        loader: () => fetch("/public/apps.json"),
        element: <MyInstallation></MyInstallation>,
      },
      {
        loader: () => fetch("/public/apps.json"),
        path: "/AppDetails/:id",
        element: <AppDetails></AppDetails>,
      },
      {
        path: "/AppNotFound",
        element: <AppNotFound></AppNotFound>,
      },
      {
        path: "*",
        element: <ErrorPage></ErrorPage>,
      },
    ],
  },
]);
