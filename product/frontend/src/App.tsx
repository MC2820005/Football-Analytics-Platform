import { useState } from 'react'
import './App.css'
import './Dashboard.css'
import Dashboard from './Dashboard'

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
  const [selectedClub, setSelectedClub] = useState<number | null>(null)

  // specified file paths to the club logos in order to display them
  // ids here match the ids assigned to the clubs in the database
  const clubs = [
    { id: 1, name: 'Arsenal', logo: '/club-logos/arsenal_logo.png' },
    { id: 2, name: 'Aston Villa', logo: '/club-logos/astonvilla_logo.png' },
    { id: 3, name: 'Bournemouth', logo: '/club-logos/bournemouth_logo.png' },
    { id: 4, name: 'Brentford', logo: '/club-logos/brentford_logo.png' },
    { id: 5, name: 'Brighton & Hove Albion', logo: '/club-logos/brighton_logo.png' },
    { id: 6, name: 'Chelsea', logo: '/club-logos/chelsea_logo.png' },
    { id: 7, name: 'Coventry City', logo: '/club-logos/coventry_logo.png' },
    { id: 8, name: 'Crystal Palace', logo: '/club-logos/crystalpalace_logo.png' },
    { id: 9, name: 'Everton', logo: '/club-logos/everton_logo.png' },
    { id: 10, name: 'Fulham', logo: '/club-logos/fulham_logo.png' },
    { id: 11, name: 'Hull City', logo: '/club-logos/hullcity_logo.png' },
    { id: 12, name: 'Ipswich Town', logo: '/club-logos/ipswich_logo.png' },
    { id: 13, name: 'Leeds United', logo: '/club-logos/leeds_logo.png' },
    { id: 14, name: 'Liverpool', logo: '/club-logos/liverpool_logo.png' },
    { id: 15, name: 'Manchester City', logo: '/club-logos/mancity_logo.png' },
    { id: 16, name: 'Manchester United', logo: '/club-logos/manutd_logo.png' },
    { id: 17, name: 'Newcastle United', logo: '/club-logos/newcastle_logo.png' },
    { id: 18, name: 'Nottingham Forest', logo: '/club-logos/nottinghamforest_logo.png' },
    { id: 19, name: 'Sunderland', logo: '/club-logos/sunderland_logo.png' },
    { id: 20, name: 'Tottenham Hotspur', logo: '/club-logos/spurs_logo.png' },
  ]

  // stores club info retrieved from the backend
  const [databaseClubs, setDatabaseClubs] = useState<
  {
    clubId: number
    clubName: string
    stadiumName: string
    startingBudget: number
  }[]
  >([])

  // controls what screen is displayed
  const [currentPage, setCurrentPage] = useState('career')
  // storing the careerId
  const [careerId, setCareerId] = useState<number>(0)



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
          credentials: 'include',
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

  // Retrieve the club info from the database, called upon clicking NewCareer button
  async function handleOpenClubSelection() {
    // Open the club selection popup
    setShowClubSelection(true)

    try {
      // Request all clubs from the backend
      const response = await fetch('http://localhost:8080/api/clubs')
      if (!response.ok) {
        throw new Error('Failed to retrieve clubs')
      }
      // Convert the response into JSON
      const data = await response.json()
      // Store the retrieved clubs
      setDatabaseClubs(data)
    } catch (error) {
      alert('Unable to retrieve club information.')
      console.error(error)
    }
  }

  // returns matching club info from the database 
  const selectedClubData = databaseClubs.find(
    (club) => club.clubId === selectedClub
  )
  
  // Creates a new Career for the user, called upon clicking the Confirm button upon selecting a club
  async function handleConfirmClub() {
    if (!selectedClub) {
      alert('Please select a club.')
      return
    }

    try {
      const response = await fetch(
        'http://localhost:8080/api/careers',
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            clubId: selectedClub,
          }),
        }
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create career')
      }

      alert(`Career created successfully! ${data.careerName}`)
      setCareerId(data.careerId) // we get our careerId
      // popup is closed
      setShowClubSelection(false)
      // now display the Main Dashboard
      setCurrentPage('dashboard')

    } catch (error) {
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
      currentPage === 'dashboard' ? (
        // Main Dashboard
        <Dashboard
          clubName={selectedClubData?.clubName ?? ''}
          clubLogo={clubs.find(club => club.id === selectedClub)?.logo ?? ''}
          userEmail={email}
          careerId={careerId}
        />
      ) : (
        // Career Selection Page
        <div className="login-page">
          <header className="page-header">
            <h1>Football Analytics Platform</h1>
          </header>

          <main className="career-selection-container">
            <section className="career-selection-card">
              <h2>Welcome to Your Football Career</h2>
              <p>What would you like to do?</p>

              <button
                type="button"
                onClick={handleOpenClubSelection}
              >
                New Career
              </button>

              <button type="button">
                Load Saved Career
              </button>
            </section>
          </main>

          {showClubSelection && (
            <div className="club-popup-overlay">
              <section className="club-popup">

                {/* Button to close the popup */}

                <button
                  className="club-close-button"
                  type="button"
                  onClick={() => setShowClubSelection(false)}
                  aria-label="Close club selection"
                >
                  &times;
                </button>

                {/* Popup heading and description */}

                <h2>Choose Your Club</h2>
                <p>Select a club to begin your career.</p>

                {/* Grid displaying all available clubs */}

                <div className="club-grid">
                  {clubs.map((club) => (
                    <button
                      key={club.name}
                      type="button"
                      className={`club-option ${selectedClub === club.id ? 'selected' : ''}`}
                      onClick={() => setSelectedClub(club.id)}
                    >
                      <img src={club.logo} alt={`${club.name} crest`} />
                      <span>{club.name}</span>
                    </button>
                  ))}
                </div>

                {/* Displays the selected club and its starting budget */}

                <div className="selected-club-info">
                  {selectedClub ? (
                    <>
                      <h3>{selectedClubData?.clubName}</h3>
                      <p>Stadium: {selectedClubData?.stadiumName}</p>
                      <p>
                        Starting Budget:{' '}
                        <strong>
                          {selectedClubData
                            ? `£${selectedClubData.startingBudget.toLocaleString('en-GB')}`
                            : 'Loading...'}
                        </strong>
                      </p>
                    </>
                  ) : (
                    <p>Select a club to see its information.</p>
                  )}
                </div>

                {/* Button to confirm the selected club */}

                <button
                  className="confirm-club-button"
                  type="button"
                  disabled={!selectedClub}
                  onClick={handleConfirmClub}
                >
                  Confirm Club
                </button>

              </section>
            </div>
          )}
        </div>
      )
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
