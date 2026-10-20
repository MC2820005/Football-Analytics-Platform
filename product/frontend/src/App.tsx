
import './App.css'

function App() {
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
              required
            />

            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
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
