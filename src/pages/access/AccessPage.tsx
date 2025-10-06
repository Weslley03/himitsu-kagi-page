import { useAtom } from 'jotai'
import styles from './Access.module.scss'
import { currentStepAtom } from '../../stores/accessAtoms'
import RegisterForm from '../../components/AccessPage/RegisterForm'
import LoginForm from '../../components/AccessPage/LoginForm'

const AccessPage = () => {
  const [currentStep] = useAtom(currentStepAtom)

  const verifyCurrentStepAndShowForm = () => {
    switch (currentStep) {
      case (0): return <RegisterForm />
      case (1): return <LoginForm />
      default: return <></>
    }
  }

  return (
    <div className={styles.accessPage}>
      <span> {currentStep === 0 ? 'register-user' : 'auth-user'} </span>
      <div className={styles.formSection}>
        {verifyCurrentStepAndShowForm()}
      </div>
    </div>
  )
}

export default AccessPage