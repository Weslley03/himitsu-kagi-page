import axios from "axios";
import { jwtDecode } from "jwt-decode";
import type { AuthDTO } from "../dtos/AuthDTO";
import type { AuthResponse } from "../dtos/AuthResponse";

export class AuthService {
  private static baseUrl = import.meta.env.VITE_API_URL

  public static async authUser(dto: AuthDTO): Promise<AuthResponse> {
    const response = await axios.post<AuthResponse>(`${this.baseUrl}/auth`, dto)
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