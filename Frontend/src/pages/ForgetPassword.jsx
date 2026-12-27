import { useState } from 'react'

function ForgetPassword() {

    const [inputClicked, setInputClicked] = useState({
        email: false,
        otp: false,
        newPassword: false,
        confirmPassword: false
    })
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSendOtp = () => {
    console.log('Send OTP to:', email)
  }

  return (
    <>
      {step == 1 && <div>
        <h1>Forget Password</h1>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="button" onClick={handleSendOtp}>
          Send OTP
        </button>
      </div>}

      {step == 2 && <div>
        <h1>Enter OTP</h1>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(event) => setOtp(event.target.value)}
        />
        <button type="button" onClick={handleVerifyOtp}>
          Verify OTP
        </button>
      </div>}

      {step == 3 && <div>
        <h1>Reset Password</h1>
        <input
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
        <button type="button" onClick={handleResetPassword}>
          Reset Password
        </button>
      </div>}
    </>
  )
}

export default ForgetPassword