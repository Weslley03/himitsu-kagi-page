import axios from "axios";
import type { AuthDTO } from "../dtos/AuthDTO";
import type { AuthResponse } from "../dtos/AuthResponse";

export class AuthService {
  private static baseUrl = import.meta.env.VITE_API_URL

  public static async authUser(dto: AuthDTO): Promise<AuthResponse> {
    const response = await axios.post<AuthResponse>(`${this.baseUrl}/auth`, dto)
    return response.data
  }
}