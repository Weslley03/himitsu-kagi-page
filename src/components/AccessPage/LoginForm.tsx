import { useAtom } from 'jotai'
import { setStepAtom } from '../../stores/accessAtoms'
import styles from './LoginForm.module.scss'
import InputText from '../Input/InputText/InputText'
import { useState } from 'react'
import EyeOff from '../Icons/EyeOff'
import EyeOn from '../Icons/EyeOn'
import DefaultButton from '../Buttons/DefaultButton'
import { AuthService } from '../../services/auth-service'
import { useNavigate } from 'react-router-dom'
import { setUserAtom } from '../../stores/userAtoms'
import { useToast } from '../../contexts/ToastContext'
import { AxiosError } from 'axios'

const LoginForm = () => {
  const [, setStep] = useAtom(setStepAtom)
  const [, setUser] = useAtom(setUserAtom)

  const [seePassword, setSeePassword] = useState(false)
  const [loginData, setloginData] = useState({ email: '', password: '' })

  const navigate = useNavigate()
  const { addToast } = useToast()

  const handleChangeFormData = (field: 'email' | 'password', value: string) => {
    setloginData((prevData) => ({
      ...prevData,
      [field]: value
    }))
  }

  const login = async () => {
    try {
      const data = await AuthService.authUser(loginData)

      if (data.user) {
        addToast('user authenticate!', 'success', 2000)
        localStorage.setItem('token', data?.token ?? '')
        setUser(data.user)
        setTimeout(() => {
          navigate('/')
        }, 2000)
      }

    } catch (e) {
      console.error('e', e)
      if (e instanceof AxiosError && e.code !== 'ERR_NETWORK') {
        addToast(`Dam! ${e.response?.data?.message}`, 'error')
      } else {
        addToast('Dam! We had a problem. try again later.', 'error')
      }
    }
  }

  return (
    <div className={styles.registerForm}>

      <div className={styles.inputs}>
        <InputText value={loginData.email}
          onChange={(value: string) => handleChangeFormData('email', value)} placeholder='email' />
        <InputText value={loginData.password} isPassword={!seePassword} icon={seePassword ? <EyeOff /> : <EyeOn />}
          onChange={(value: string) => handleChangeFormData('password', value)} placeholder='password' actionForIcon={() => setSeePassword(!seePassword)} />
      </div>

      <div className={styles.buttons}>
        <DefaultButton text='registrar' onClick={() => setStep(0)} />
        <DefaultButton text='login' onClick={() => login()} classes={styles.primary} />
      </div>

    </div>
  )
}

export default LoginForm