import { createBrowserRouter } from "react-router-dom";
import AccessPage from "../pages/access/AccessPage";
import PrivateRoute from "./PrivateRoute";
import HomePage from "../pages/home/HomePage";
import UserProfilePage from "../pages/profile/UserProfilePage";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PrivateRoute />,
    children: [
      { index: true, element: <HomePage /> },
      { path: '/user-profile', element: <UserProfilePage /> }
    ]
  },
  { path: '/access', element: <AccessPage /> }
]);