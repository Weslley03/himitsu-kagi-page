import axios from "axios";
import { jwtDecode } from "jwt-decode";
import type { AuthDTO } from "../dtos/AuthDTO";
import type { AuthResponse } from "../dtos/AuthResponse";
import type { User } from "../dtos/UserDTO";
import type { UserConfigDTO } from "../dtos/UserConfigDTO";

export class AuthService {
  private static baseUrl = import.meta.env.VITE_API_URL

  public static async authUser(dto: AuthDTO): Promise<AuthResponse> {
    const response = await axios.post<AuthResponse>(`${this.baseUrl}/auth`, dto)
    return response.data
  }

  public static async getUserMe(token: string): Promise<User & UserConfigDTO> {
    const response = await axios.get<User & UserConfigDTO>(`${this.baseUrl}/user/me`, { headers: { Authorization: `Bearer ${token}` } })
    return response.data
  }

  public static validateToken(token: string | null): boolean {
    try {
      if (!token) throw Error()
      const decoded = jwtDecode(token)
      const currentTime = Date.now() / 1000

      if (decoded.exp && decoded.exp < currentTime) {
        throw Error()
      }

      return true
    } catch (e) {
      console.error(e)
      localStorage.removeItem('token')
      return false
    }
  }
}