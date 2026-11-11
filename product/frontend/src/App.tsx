import { useState } from 'react'
import './App.css'

function App() {
  // the following 2 lines capture our user input for logging in to their account
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // these are for once you click on SignUp button (To register) (We store the user input)
  const [showRegister, setShowRegister] = useState(false)

  const [registerEmail, setRegisterEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // tracking if user has logged in or not
  const[isLoggedIn, setIsLoggedIn] = useState(false)
  
  // For the club selection popup
  const [showClubSelection, setShowClubSelection] = useState(false)
  const [selectedClub, setSelectedClub] = useState<string | null>(null)

  async function handleRegister(event: React.SyntheticEvent<HTMLFormElement>){
    // Stop form from refreshing page
    event.preventDefault()

    if(registerPassword != confirmPassword){
      alert('Passwords do not match!')
      return
    }

    try{
      // Send registration details to Backend
      const response = await fetch(
        'http://localhost:8080/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: registerEmail,
            password: registerPassword,
          }),
        }
      )
      
      // Read response returned by backend
      const data = await response.json().catch(() => ({}))

      if(!response.ok){
        throw new Error(data.message || 'Registration failed')
      }

      // Display success message
      alert('Account created successfully!')

      // Clear the registration input fields
      setRegisterEmail('')
      setRegisterPassword('')
      setConfirmPassword('')

      // Close the registration popup
      setShowRegister(false)
    } catch (error){
      // Display error if something went wrong
      if(error instanceof Error){
        alert(error.message)
      }
      else{
        alert('Something went wrong. Please try again.')
      }
    }
  }

  async function handleLogin(event: React.SyntheticEvent<HTMLFormElement>) {
    // Prevent the page from refreshing
    event.preventDefault()

    try {
      // Send login details to the backend
      const response = await fetch(
        'http://localhost:8080/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      )

      // Read the backend response
      const data = await response.json().catch(() => ({}))

      // Check if login was unsuccessful
      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password')
      }

      // Login successful
      setIsLoggedIn(true)
      console.log(data)

    } catch (error) {
      // Display an error message
      if (error instanceof Error) {
        alert(error.message)
      } else {
        alert('Something went wrong. Please try again.')
      }
    }
  }

  return (
    <>
      {isLoggedIn ? (
        // Career Selection Page
        <div className="login-page">
          <header className="page-header">
            <h1>Football Analytics Platform</h1>
          </header>

          <main className="career-selection-container">
            <section className="career-selection-card">
              <h2>Welcome to Your Football Career</h2>
              <p>What would you like to do?</p>

              <button type="button">
                New Career
              </button>

              <button type="button">
                Load Saved Career
              </button>
            </section>
          </main>
        </div>
      ) : (
        // Login Page
        <div className="login-page">
          <header className="page-header">
            <h1>Football Analytics Platform</h1>
          </header>

          <main className="login-container">
            <section className="login-card">
              <h2>Welcome Back</h2>
              <p>Sign in to continue to your football career.</p>

              <form onSubmit={handleLogin}>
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
                Don't have an account?{' '}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setShowRegister(true)
                  }}
                >
                  Sign up
                </a>
              </p>
            </section>
          </main>

          {showRegister && (
            <div className="register-overlay">
              <section className="register-card">
                <button
                  className="close-button"
                  type="button"
                  onClick={() => setShowRegister(false)}
                  aria-label="Close registration"
                >
                  &times;
                </button>

                <h2>Register</h2>

                <form onSubmit={handleRegister}>
                  <label htmlFor="register-email">Email Address</label>
                  <input
                    type="email"
                    id="register-email"
                    placeholder="Enter your email"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    required
                  />

                  <label htmlFor="register-password">Password</label>
                  <input
                    type="password"
                    id="register-password"
                    placeholder="Enter your password"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    required
                  />

                  <label htmlFor="confirm-password">Confirm Password</label>
                  <input
                    type="password"
                    id="confirm-password"
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />

                  <button type="submit">Create Account</button>
                </form>

                <button
                  className="cancel-button"
                  type="button"
                  onClick={() => setShowRegister(false)}
                >
                  Cancel
                </button>
              </section>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default App
