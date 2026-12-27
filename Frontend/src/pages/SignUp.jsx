import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

const serverUrl = (import.meta.env.VITE_SERVER_URL || 'http://localhost:8000').replace(/\/$/, '')

function SignUp() {
  const [form, setForm] = useState({ name: '', userName: '', email: '', password: '' })
  const [feedback, setFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSignUp = async (event) => {
    event.preventDefault()
    setFeedback(null)
    setIsSubmitting(true)

    try {
      const response = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          name: form.name,
          userName: form.userName,
          email: form.email,
          password: form.password,
        },
        { withCredentials: true },
      )
      dispatch(setUserData(response.data.user))
      setFeedback({ type: 'success', message: 'Account created. You can sign in now.' })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.response?.data?.message || 'Unable to create account. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen bg-[#0c1319] text-[#e7e9e8] md:grid-cols-[0.9fr_1.1fr]">
      <aside className="hidden min-h-screen flex-col justify-between bg-[#142b3b] px-10 py-10 md:flex lg:px-16">
        <a href="/signup" className="w-fit font-serif text-3xl tracking-tight text-white">
          folio<span className="text-[#8cb5c9]">.</span>
        </a>
        <div className="max-w-md pb-8">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#9bb8c6]">
            A space for what you love
          </p>
          <h2 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#f0f1ee] lg:text-6xl">
            Find your people through what you love.
          </h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-[#b2c1c8]">
            Make a home for the things you collect, and see what catches someone else&apos;s eye.
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#9bb8c6]">Collect · Connect · Come back</p>
      </aside>

      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="w-full max-w-sm">
          <a href="/signup" className="mb-10 inline-block font-serif text-3xl tracking-tight text-white md:hidden">
            folio<span className="text-[#8cb5c9]">.</span>
          </a>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8cb5c9]">
            Start your collection
          </p>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-[#f0f1ee]">
            Make yourself at home.
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#a3afb5]">
            A good place to keep the things you find.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSignUp}>
            {[
              ['name', 'Name', 'text', 'Ada Lovelace'],
              ['userName', 'Username', 'text', 'adalovelace'],
              ['email', 'Email', 'email', 'you@example.com'],
              ['password', 'Password', 'password', 'At least 8 characters'],
            ].map(([field, label, type, placeholder]) => (
              <label key={field} className="block text-xs font-medium uppercase tracking-[0.12em] text-[#b6c0c4]">
                {label}
                <input
                  name={field}
                  type={type}
                  placeholder={placeholder}
                  autoComplete={
                    field === 'name'
                      ? 'name'
                      : field === 'userName'
                        ? 'username'
                        : field === 'email'
                          ? 'email'
                          : 'new-password'
                  }
                  value={form[field]}
                  onChange={handleChange}
                  required
                  minLength={field === 'password' ? 8 : undefined}
                  className="mt-1 block w-full border-0 border-b border-[#40515b] bg-transparent px-0 py-2.5 text-sm normal-case tracking-normal text-[#eef0ef] outline-none transition placeholder:text-[#65747d] focus:border-[#8cb5c9] focus:ring-0"
                />
              </label>
            ))}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 w-full rounded-md bg-[#315c78] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#3d6c89] focus:outline-none focus:ring-2 focus:ring-[#8cb5c9] focus:ring-offset-2 focus:ring-offset-[#0c1319]"
            >
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          {feedback && (
            <p
              role={feedback.type === 'error' ? 'alert' : 'status'}
              className={`mt-4 text-sm ${feedback.type === 'error' ? 'text-rose-300' : 'text-[#a8c8a4]'}`}
            >
              {feedback.message}
            </p>
          )}

          <p className="mt-7 text-sm text-[#9ba8ae]">
            Already on Folio?{' '}
            <a
              href="/signin"
              className="font-medium text-[#c0d8e2] hover:underline"
            >
              Sign in
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}

export default SignUp