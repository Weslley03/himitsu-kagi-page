import { Navigate, Outlet } from "react-router-dom";
import { AuthService } from "../serices/auth-service";

const PrivateRoute = () => {
  const token = localStorage.getItem('token')
  const isAuthenticated = AuthService.validateToken(token)
  return isAuthenticated ? <Outlet /> : <Navigate to="/access" replace />;
}

export default PrivateRoute