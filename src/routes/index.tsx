import { createBrowserRouter } from "react-router-dom";
import AccessPage from "../pages/access/AccessPage";
import PrivateRoute from "./PrivateRoute";
import HomePage from "../pages/home/HomePage";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PrivateRoute />,
    children: [
      { index: true, element: <HomePage /> }
    ]
  },
  { path: '/access', element: <AccessPage /> }
]);