import SetupIcon from '../../components/Icons/SetupIcon'
import styles from './HomePage.module.scss'

const HomePage = () => {
  return (
    <div className={styles.homePage}>

      {/* title-section */}
      <div className={styles.titleSection}>
        <h1> password manager </h1>
        <div className={styles.setupButton}> <SetupIcon /> </div>
      </div>

      {/* password-section */}
      <div className={styles.passwordSection}>

        <div className={styles.header}>
          <span> 100 apps </span>
          <div> search-password-input </div>
        </div>

        <div className={styles.content}>

          {/* vault-item-component */}
          <div className={styles.item}>
            <span className={styles.itemTitle}> github </span>
            <span className={styles.openPasswordButton}> open-password </span>
          </div>

        </div>

      </div>

    </div>
  )
}

export default HomePage