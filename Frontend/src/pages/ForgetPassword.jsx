import { useState } from 'react'
import axios from 'axios'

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
  const [errorMessage, setErrorMessage] = useState('')

  const setInputFocus = (field, isClicked) => {
    setInputClicked((current) => ({ ...current, [field]: isClicked }))
  }

  const handleStep1 = async () => {
    setErrorMessage('')
    try {
      const response = await axios.post('http://localhost:8000/api/auth/send-otp', { email })
      console.log(response.data)
      setStep(2)
    } catch (error) {
      console.error('Error sending OTP:', error)
      setErrorMessage(error.response?.data?.message || error.message || 'Unable to send the verification code.')
    }
  }

  const handleStep2 = async () => {
    setErrorMessage('')
    try {
      const response = await axios.post('http://localhost:8000/api/auth/verify-otp', { email, otp })
      console.log(response.data)
      setStep(3)
    } catch (error) {
      console.error('Error verifying OTP:', error)
      setErrorMessage(error.response?.data?.message || error.message || 'Unable to verify the code.')
    }
  }

  const handleStep3 = async () => {
    setErrorMessage('')
    try {
      const response = await axios.post('http://localhost:8000/api/auth/reset-password', { email, newPassword })
      console.log(response.data)
    } catch (error) {
      console.error('Error resetting password:', error)
      setErrorMessage(error.response?.data?.message || error.message || 'Unable to reset the password.')
    }
  }

  return (
    <main className="grid min-h-screen bg-[#0c1319] text-[#e7e9e8] md:grid-cols-[0.9fr_1.1fr]">
      <aside className="hidden min-h-screen flex-col justify-between bg-[#142b3b] px-10 py-10 md:flex lg:px-16">
        <a href="/signin" className="w-fit font-serif text-3xl tracking-tight text-white">
          folio<span className="text-[#8cb5c9]">.</span>
        </a>
        <div className="max-w-md pb-8">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#9bb8c6]">
            Find your way back
          </p>
          <h2 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#f0f1ee] lg:text-6xl">
            Your collection is waiting for you.
          </h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-[#b2c1c8]">
            Reset your password and return to the things you love.
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#9bb8c6]">Collect · Connect · Come back</p>
      </aside>


      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="w-full max-w-sm">
          <a href="/signin" className="mb-10 inline-block font-serif text-3xl tracking-tight text-white md:hidden">
            folio<span className="text-[#8cb5c9]">.</span>
          </a>

          <div className="mb-8 flex items-center gap-2" aria-label={`Password reset step ${step} of 3`}>
            {[1, 2, 3].map((item) => (
              <span
                key={item}
                className={`h-0.5 flex-1 rounded-full ${item <= step ? 'bg-[#8cb5c9]' : 'bg-[#40515b]'}`}
              />
            ))}
          </div>

          {step === 1 && (
            <>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8cb5c9]">
                Step 1 of 3
              </p>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-[#f0f1ee]">
                Forgot your password?
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#a3afb5]">
                Enter your email and we&apos;ll send you a reset code.
              </p>

              <div className="mt-8 space-y-7">
                <label
                  className={`block text-xs font-medium uppercase tracking-[0.12em] transition-colors ${inputClicked.email ? 'text-[#8cb5c9]' : 'text-[#b6c0c4]'}`}
                  htmlFor="reset-email"
                >
                  Email
                  <input
                    id="reset-email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onFocus={() => setInputFocus('email', true)}
                    onBlur={() => setInputFocus('email', false)}
                    className={`mt-1 block w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm normal-case tracking-normal text-[#eef0ef] outline-none transition placeholder:text-[#65747d] focus:ring-0 ${inputClicked.email ? 'border-[#8cb5c9]' : 'border-[#40515b]'}`}
                  />
                </label>
                <button
                  type="button"
                  onClick={handleStep1}
                  className="w-full rounded-md bg-[#315c78] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#3d6c89] focus:outline-none focus:ring-2 focus:ring-[#8cb5c9] focus:ring-offset-2 focus:ring-offset-[#0c1319]"
                >
                  Send OTP
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8cb5c9]">
                Step 2 of 3
              </p>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-[#f0f1ee]">
                Check your inbox.
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#a3afb5]">
                Enter the code sent to your email address.
              </p>

              <div className="mt-8 space-y-7">
                <label
                  className={`block text-xs font-medium uppercase tracking-[0.12em] transition-colors ${inputClicked.otp ? 'text-[#8cb5c9]' : 'text-[#b6c0c4]'}`}
                  htmlFor="reset-otp"
                >
                  Verification code
                  <input
                    id="reset-otp"
                    type="text"
                    placeholder="Enter OTP"
                    autoComplete="one-time-code"
                    value={otp}
                    onChange={(event) => setOtp(event.target.value)}
                    onFocus={() => setInputFocus('otp', true)}
                    onBlur={() => setInputFocus('otp', false)}
                    className={`mt-1 block w-full border-0 border-b bg-transparent px-0 py-2.5 text-base normal-case tracking-[0.35em] text-[#eef0ef] outline-none transition placeholder:tracking-normal placeholder:text-[#65747d] focus:ring-0 ${inputClicked.otp ? 'border-[#8cb5c9]' : 'border-[#40515b]'}`}
                  />
                </label>
                <button
                  type="button"
                  onClick={handleStep2}
                  className="w-full rounded-md bg-[#315c78] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#3d6c89] focus:outline-none focus:ring-2 focus:ring-[#8cb5c9] focus:ring-offset-2 focus:ring-offset-[#0c1319]"
                >
                  Verify OTP
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8cb5c9]">
                Step 3 of 3
              </p>
              <h1 className="font-serif text-4xl font-normal tracking-tight text-[#f0f1ee]">
                Choose a new password.
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#a3afb5]">
                Make it memorable, but keep it secure.
              </p>

              <div className="mt-8 space-y-7">
                <label
                  className={`block text-xs font-medium uppercase tracking-[0.12em] transition-colors ${inputClicked.newPassword ? 'text-[#8cb5c9]' : 'text-[#b6c0c4]'}`}
                  htmlFor="new-password"
                >
                  New password
                  <input
                    id="new-password"
                    type="password"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    onFocus={() => setInputFocus('newPassword', true)}
                    onBlur={() => setInputFocus('newPassword', false)}
                    className={`mt-1 block w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm normal-case tracking-normal text-[#eef0ef] outline-none transition placeholder:text-[#65747d] focus:ring-0 ${inputClicked.newPassword ? 'border-[#8cb5c9]' : 'border-[#40515b]'}`}
                  />
                </label>
                <label
                  className={`block text-xs font-medium uppercase tracking-[0.12em] transition-colors ${inputClicked.confirmPassword ? 'text-[#8cb5c9]' : 'text-[#b6c0c4]'}`}
                  htmlFor="confirm-password"
                >
                  Confirm password
                  <input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    onFocus={() => setInputFocus('confirmPassword', true)}
                    onBlur={() => setInputFocus('confirmPassword', false)}
                    className={`mt-1 block w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm normal-case tracking-normal text-[#eef0ef] outline-none transition placeholder:text-[#65747d] focus:ring-0 ${inputClicked.confirmPassword ? 'border-[#8cb5c9]' : 'border-[#40515b]'}`}
                  />
                </label>
                <button
                  type="button"
                  onClick={handleStep3}
                  className="w-full rounded-md bg-[#315c78] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#3d6c89] focus:outline-none focus:ring-2 focus:ring-[#8cb5c9] focus:ring-offset-2 focus:ring-offset-[#0c1319]"
                >
                  Reset Password
                </button>
              </div>
            </>
          )}

          {errorMessage && (
            <p className="mt-4 text-sm text-rose-300" role="alert">
              {errorMessage}
            </p>
          )}

          <p className="mt-8 text-sm text-[#9ba8ae]">
            Remembered it?{' '}
            <a className="font-medium text-[#c0d8e2] hover:underline" href="/signin">
              Sign in
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}

export default ForgetPassword