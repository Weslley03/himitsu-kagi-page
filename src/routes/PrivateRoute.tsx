import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const isAuthenticated = false
  return isAuthenticated ? <Outlet /> : <Navigate to="/access" replace />;
}

export default PrivateRoute