import type React from 'react';
import styles from './DefaultButton.module.scss'

interface DefaultButtonProps {
  text: string
  onClick: () => void,
  classes?: string,
}

const DefaultButton: React.FC<DefaultButtonProps> = ({
  text,
  onClick,
  classes = '',
}) => {
  return (
    <div className={`${styles.container} ${classes}`} onClick={() => onClick()}>
      <button> {text} </button>
    </div>
  )
}

export default DefaultButton