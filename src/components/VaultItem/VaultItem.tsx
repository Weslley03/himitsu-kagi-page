import React, { useState } from 'react'
import styles from './VaultItem.module.scss'
import EyeOff from '../Icons/EyeOff'
import type { VaultItemDTO } from '../../dtos/VaultItemDTO'

type VaultItemProps = {
  vaultItem: VaultItemDTO
}

const VaultItem: React.FC<VaultItemProps> = ({ vaultItem }) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className={styles.item}>

      <span className={styles.itemTitle}> {vaultItem.serviceName} </span>

      <span className={styles.openPasswordButton} onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? vaultItem.passwordEncrypted : <EyeOff />}
      </span>

    </div>
  )
}

export default VaultItem