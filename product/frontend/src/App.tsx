import { useState } from 'react'
import './App.css'

function App() {
  // the following 2 lines capture our user input
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="login-page">
      <header className="page-header">
        <h1>Football Analytics Platform</h1>
      </header>

      <main className="login-container">
        <section className="login-card">
          <h2>Welcome Back</h2>
          <p>Sign in to continue to your football career.</p>

          <form>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

            <button type="submit">Sign In</button>
          </form>

          <p className="signup-text">
            Don't have an account? <a href="#">Sign up</a>
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
