import type { User } from "./UserDTO"

export type AuthResponse = {
  status: number
  message: string
  user?: User
  token?: string
}