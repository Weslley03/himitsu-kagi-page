import axios from "axios"
import type { UserVaultDTO } from "../dtos/UserVaultDTO"

export class UserVaultService {
  private static baseUrl = import.meta.env.VITE_API_URL

  public static async getUserVault() {
    const token = localStorage.getItem('token')
    const response = await axios.get<{ response: UserVaultDTO }>(`${this.baseUrl}/user-vault`, { headers: { Authorization: `Bearer ${token}` } })
    return response.data.response
  }
}