import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

const serverUrl = (import.meta.env.VITE_SERVER_URL || 'http://localhost:8000').replace(/\/$/, '')

function useGetCurrentUser() {
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await axios.get(`${serverUrl}/api/user/current`, {
          withCredentials: true,
        })
        dispatch(setUserData(response.data))
      } catch (error) {
        console.error('Error fetching current user:', error)
      }
    }

    fetchCurrentUser()  
  }, [dispatch])
}

export default useGetCurrentUser