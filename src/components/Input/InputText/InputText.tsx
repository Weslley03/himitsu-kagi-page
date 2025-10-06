import type React from 'react';
import styles from './InputText.module.scss'

interface InputTextProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;

  icon?: React.ReactNode;
  actionForIcon?: () => void;
  isPassword?: boolean;
}

const InputText: React.FC<InputTextProps> = ({
  value,
  onChange,
  placeholder = '',
  icon,
  actionForIcon,
  isPassword = false,
}) => {
  return (
    <div className={styles.shell}>
      <input
        type={isPassword ? `password` : `text`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {icon && (
        <div className={styles.icon} onClick={() => actionForIcon && actionForIcon()}>
          {icon}
        </div>
      )}
    </div>
  )
}

export default InputText