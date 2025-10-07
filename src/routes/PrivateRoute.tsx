import { useAtom } from "jotai";
import { Navigate, Outlet } from "react-router-dom";
import { userAtom } from "../stores/userAtoms";

const PrivateRoute = () => {
  const [user] = useAtom(userAtom)

  const isAuthenticated = !!user

  return isAuthenticated ? <Outlet /> : <Navigate to="/access" replace />;
}

export default PrivateRoute