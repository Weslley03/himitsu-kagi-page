import { Navigate, Outlet } from "react-router-dom";
import { AuthService } from "../services/auth-service";
import { useAtom } from "jotai";
import { setUserAtom, userAtom } from "../stores/userAtoms";

import { useEffect } from "react";

const PrivateRoute = () => {
  const [user] = useAtom(userAtom)
  const [, setUser] = useAtom(setUserAtom)

  const token = localStorage.getItem('token')
  const isAuthenticated = AuthService.validateToken(token)

  useEffect(() => {
    const fetchUser = async () => {
      if (token && isAuthenticated && !user) {
        const userData = await AuthService.getUserMe(token)
        setUser(userData)
      }
    }

    fetchUser()
  }, [token, isAuthenticated, user, setUser])

  return isAuthenticated ? <Outlet /> : <Navigate to="/access" replace />;
}

export default PrivateRoute