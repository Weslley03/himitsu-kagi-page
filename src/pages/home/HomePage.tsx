import { useNavigate } from 'react-router-dom'
import SetupIcon from '../../components/Icons/SetupIcon'
import styles from './HomePage.module.scss'
import { useEffect, useState } from 'react'
import { UserVaultService } from '../../services/user-vault-service'
import VaultItem from '../../components/VaultItem/VaultItem'
import type { VaultItemDTO } from '../../dtos/VaultItemDTO'

const HomePage = () => {
  const navigate = useNavigate()

  const [passwordsCount, setPasswordsCount] = useState(0)
  const [vaultItems, setVaultItems] = useState<VaultItemDTO[]>([])

  const buildVaultItems = () => {
    return vaultItems.map((vaultI) => {
      return <VaultItem vaultItem={vaultI} />
    })
  }

  useEffect(() => {
    const initPage = async () => {
      const { vaultItem: vaultItems } = await UserVaultService.getUserVault()
      setPasswordsCount(vaultItems.length ?? 0)
      setVaultItems(vaultItems)
    }
    initPage()
  }, [])

  return (
    <div className={styles.homePage}>

      {/* title-section */}
      <div className={styles.titleSection}>
        <h1> password manager </h1>
        <div className={styles.setupButton} onClick={() => navigate('/user-profile')}> <SetupIcon /> </div>
      </div>

      {/* password-section */}
      <div className={styles.passwordSection}>

        <div className={styles.header}>
          <span> {passwordsCount} {passwordsCount !== 1 ? 'apps' : 'app'} </span>
          <div> search-password-input </div>
        </div>

        <div className={styles.content}>
          {buildVaultItems()}
        </div>

      </div>

    </div>
  )
}

export default HomePage