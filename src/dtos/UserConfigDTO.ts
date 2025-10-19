export type UserConfigDTO = {
  id: string
  userId: string
  passwordSalt: string
  encryptionSalt: string
  iterations: number
  kdf: string
  createAt: Date
  updatedAt: Date
}
