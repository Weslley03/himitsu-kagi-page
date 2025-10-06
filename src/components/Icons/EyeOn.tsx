import React from "react"

type IconProps = {
  size?: number
  color?: string
}

const EyeOn: React.FC<IconProps> = ({ size = 19, color = "currentColor" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    role="img"
    aria-hidden="false"
  >
    <title>mostrar senha</title>
    <g
      fill="none"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1.5 12s3.5-6.5 10.5-6.5S22.5 12 22.5 12 19 18.5 12 18.5 1.5 12 1.5 12z" />
      <circle cx="12" cy="12" r="3.2" fill={color} />
    </g>
  </svg>
)

export default EyeOn