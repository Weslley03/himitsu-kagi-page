import { useAtom } from "jotai"
import { userAtom } from "../../stores/userAtoms"
import { useNavigate } from "react-router-dom"

const UserProfilePage = () => {
  const [user] = useAtom(userAtom)
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    window.location.reload()
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      gap: '12px',
    }}>
      {
        user ? (
          <>
            <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}> welcome {user?.name}! </span>
            <span style={{ cursor: 'pointer' }} onClick={() => logout()}> logout-button </span>
          </>
        ) : (<span> loading... </span>)
      }
    </div>
  )
}

export default UserProfilePage