import './App.css'
import { Routes, Route, Navigate } from "react-router-dom"
import SignUp from "./pages/SignUp"
import SignIn from "./pages/SignIn"
import ForgetPassword from "./pages/ForgetPassword"
import Home from "./pages/Home"
import { useSelector } from 'react-redux'
import useGetCurrentUser from './hooks/getCurrentUser'

function App() {
  useGetCurrentUser()
  const { userData } = useSelector((state) => state.user)
  return (
    <Routes>
      <Route path='/signup' element={!userData ? <SignUp /> : <Navigate to="/" />} />
      <Route path='/signin' element={!userData ? <SignIn /> : <Navigate to="/" />} />
      <Route path='/' element={userData ? <Home /> : <SignIn />} />
      <Route path='/forget-password' element={!userData ? <ForgetPassword /> : <Navigate to="/" />} />
    </Routes>
  )
}

export default App
