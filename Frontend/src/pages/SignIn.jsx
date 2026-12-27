
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

const serverUrl = (
  import.meta.env.VITE_SERVER_URL || 'http://localhost:8000'
).replace(/\/$/, '')

function SignIn() {
  const [formData, setFormData] = useState({
    userName: '',
    password: '',
  })

  const [feedback, setFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFeedback(null)
    setIsSubmitting(true)

    try {
      const response = await axios.post(
        `${serverUrl}/api/auth/signin`,
        {
          userName: formData.userName,
          password: formData.password,
        },
        {
          withCredentials: true,
        }
      )

      dispatch(setUserData(response.data.user))

      setFeedback({
        type: 'success',
        message: 'Login successful. Redirecting...',
      })

      console.log('Login successful:', response.data)

      navigate('/')
    } catch (error) {
      console.error('Login error:', error.response?.data || error)

      setFeedback({
        type: 'error',
        message:
          error.response?.data?.message ||
          'Unable to sign in. Please check your credentials and try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen bg-[#0c1319] text-[#e7e9e8] md:grid-cols-[0.9fr_1.1fr]">
      <aside className="hidden min-h-screen flex-col justify-between bg-[#142b3b] px-10 py-10 md:flex lg:px-16">
        <a
          href="/signin"
          className="w-fit font-serif text-3xl tracking-tight text-white"
        >
          folio<span className="text-[#8cb5c9]">.</span>
        </a>

        <div className="max-w-md pb-8">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#9bb8c6]">
            A space for what you love
          </p>

          <h2 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#f0f1ee] lg:text-6xl">
            Good things are better shared.
          </h2>

          <p className="mt-6 max-w-sm text-base leading-7 text-[#b2c1c8]">
            Keep the books, ideas and finds you come across. Discover what
            others are into, too.
          </p>
        </div>

        <p className="text-xs uppercase tracking-[0.18em] text-[#9bb8c6]">
          Collect · Connect · Come back
        </p>
      </aside>

      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="w-full max-w-sm">
          <a
            href="/signin"
            className="mb-12 inline-block font-serif text-3xl tracking-tight text-white md:hidden"
          >
            folio<span className="text-[#8cb5c9]">.</span>
          </a>

          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8cb5c9]">
            Your account
          </p>

          <h1 className="font-serif text-4xl font-normal tracking-tight text-[#f0f1ee]">
            Welcome back.
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#a3afb5]">
            Pick up where you left off.
          </p>

          <form className="mt-10 space-y-7" onSubmit={handleSubmit}>
            <div>
              <label
                className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#b6c0c4]"
                htmlFor="userName"
              >
                Username
              </label>

              <input
                id="userName"
                name="userName"
                type="text"
                autoComplete="username"
                required
                value={formData.userName}
                onChange={handleChange}
                className="w-full border-0 border-b border-[#40515b] bg-transparent px-0 py-3 text-[#eef0ef] outline-none transition placeholder:text-[#65747d] focus:border-[#8cb5c9] focus:ring-0"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  className="text-xs font-medium uppercase tracking-[0.12em] text-[#b6c0c4]"
                  htmlFor="password"
                >
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-[#8cb5c9] transition hover:text-[#c0d8e2]"
                  onClick={() => navigate('/forget-password')}
                >
                  Forgot password?
                </button>
              </div>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full border-0 border-b border-[#40515b] bg-transparent px-0 py-3 text-[#eef0ef] outline-none transition placeholder:text-[#65747d] focus:border-[#8cb5c9] focus:ring-0"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-[#315c78] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#3d6c89] focus:outline-none focus:ring-2 focus:ring-[#8cb5c9] focus:ring-offset-2 focus:ring-offset-[#0c1319] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          {feedback && (
            <p
              role={feedback.type === 'error' ? 'alert' : 'status'}
              className={`mt-4 text-sm ${
                feedback.type === 'error'
                  ? 'text-rose-300'
                  : 'text-[#a8c8a4]'
              }`}
            >
              {feedback.message}
            </p>
          )}

          <p className="mt-8 text-sm text-[#9ba8ae]">
            New to Folio?{' '}
            <a
              className="font-medium text-[#c0d8e2] hover:underline"
              href="/signup"
            >
              Create an account
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}

export default SignIn
