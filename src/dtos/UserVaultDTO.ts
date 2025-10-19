import type { VaultItemDTO } from "./VaultItemDTO";

export type UserVaultDTO = {
  id: string
  userId: string
  vaultItem: VaultItemDTO[]
}