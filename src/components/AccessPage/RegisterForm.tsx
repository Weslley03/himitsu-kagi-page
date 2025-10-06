import { useAtom } from 'jotai'
import { setStepAtom } from '../../stores/accessAtoms'
import styles from './RegisterForm.module.scss'
import InputText from '../Input/InputText/InputText'
import { useState } from 'react'
import EyeOn from '../Icons/EyeOn'
import EyeOff from '../Icons/EyeOff'
import DefaultButton from '../Buttons/DefaultButton'

const RegisterForm = () => {
  const [, setStep] = useAtom(setStepAtom)

  const [seePassword, setSeePassword] = useState(false)
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '' });

  const handleChangeFormData = (field: 'name' | 'email' | 'password', value: string) => {
    setRegisterData((prevData) => ({
      ...prevData,
      [field]: value,
    }))
  }

  return (
    <div className={styles.registerForm}>

      <div className={styles.inputs}>
        <InputText value={registerData.name}
          onChange={(value: string) => handleChangeFormData('name', value)} placeholder='name' />
        <InputText value={registerData.email}
          onChange={(value: string) => handleChangeFormData('email', value)} placeholder='email' />
        <InputText value={registerData.password} isPassword={!seePassword} icon={seePassword ? <EyeOff /> : <EyeOn />}
          onChange={(value: string) => handleChangeFormData('password', value)} placeholder='password' actionForIcon={() => setSeePassword(!seePassword)} />
      </div>

      <div className={styles.buttons}>
        <DefaultButton text='login' onClick={() => setStep(1)} />
        <DefaultButton text='registrar' onClick={() => alert('registrado')} />
      </div>

    </div>
  )
}

export default RegisterForm