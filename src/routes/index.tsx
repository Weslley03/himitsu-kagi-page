import { createBrowserRouter } from "react-router-dom";
import AccessPage from "../pages/access/AccessPage";
import PrivateRoute from "./PrivateRoute";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PrivateRoute />,
    children: [
      { index: true, element: <></> }
    ]
  },
  { path: '/access', element: <AccessPage /> }
]);