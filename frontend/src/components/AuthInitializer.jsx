import { useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'

const AuthInitializer = () => {
  const { loadUser } = useAuth()

  useEffect(() => {
    loadUser()
  }, [loadUser])

  return null // This component doesn't render anything
}

export default AuthInitializer
