import { useAtom } from 'jotai'
import { setStepAtom } from '../../stores/accessAtoms'
import styles from './LoginForm.module.scss'
import InputText from '../Input/InputText/InputText'
import { useState } from 'react'
import EyeOff from '../Icons/EyeOff'
import EyeOn from '../Icons/EyeOn'
import DefaultButton from '../Buttons/DefaultButton'

const LoginForm = () => {
  const [, setStep] = useAtom(setStepAtom)

  const [seePassword, setSeePassword] = useState(false)
  const [loginData, setloginData] = useState({ email: '', password: '' })

  const handleChangeFormData = (field: 'email' | 'password', value: string) => {
    setloginData((prevData) => ({
      ...prevData,
      [field]: value
    }))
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
        <DefaultButton text='login' onClick={() => alert('feito login')} classes={styles.primary} />
      </div>

    </div>
  )
}

export default LoginForm