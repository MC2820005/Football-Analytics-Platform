import { useEffect, useState } from 'react'
import './Dashboard.css'

interface DashboardProps {
  clubName: string
  clubLogo: string
  userEmail: string
  careerId: number
}

function Dashboard({ clubName, clubLogo, userEmail, careerId }: DashboardProps) {

  const [activeTab, setActiveTab] = useState('Dashboard')
  // to show users email when the hover/click on the my profile button
  const [showProfile, setShowProfile] = useState(false)

  // containing the labels of the 4 buttons to be displayed at the top of the page
  const tabs = [
    'Dashboard',
    'Transfer Market',
    'Squad & Tactics',
    'Analytics'
  ]
  // storing the transfer budget and current season
  const [transferBudget, setTransferBudget] = useState<number | null>(null)
  const [currentSeason, setCurrentSeason] = useState('')
  
  // we recall this function when careerId changes (for different careers)
  useEffect(() => {

  async function fetchDashboardData() {
    try {
      // we get the required data from the backend
      const response = await fetch(
        `http://localhost:8080/api/careers/${careerId}/dashboard`,
        {
          method: 'GET',
          credentials: 'include'
        }
      )

      if (!response.ok) {
        throw new Error('Failed to retrieve dashboard data')
      }

      // assign the values retreived to our constants
      const data = await response.json()
      setTransferBudget(data.transferBudget)
      setCurrentSeason(data.seasonName)

    } catch (error) {
      console.error(error)
    }
  }
  
  // only call method for valid careerId's
  if (careerId !== 0) {
    fetchDashboardData()
  }

  }, [careerId])

  return (
    <div className="dashboard">

      <header className="dashboard-header">

        {/* Club Info */}
        <div className="club-info">
          <img src={clubLogo} alt={clubName} />
          <h2>{clubName}</h2>
        </div>

        {/* Navigation buttons */}
        <nav className="dashboard-nav">
          {tabs.map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'active-tab' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Right side controls (top of the page) */}
        <div className="dashboard-controls">

          <span className="game-date">
            1 September 2026
          </span>

          <button className="save-button">
            <span>💾</span>
            Save Progress
          </button>

          <div className="profile-container">
            <button
              className="profile-button"
              onClick={() => setShowProfile(!showProfile)}
            >
              <span>👤</span>
            </button>

            {showProfile && (
              <div className="profile-dropdown">
                <p>{userEmail}</p>
              </div>
            )}
          </div>

        </div>

      </header>

      {/* Main dashboard content */}
      <main className="dashboard-content">
        {/* Dashboard summary boxes */}
        <div className="dashboard-summary">

          <div className="summary-box">
            <h3>Transfer Budget:</h3>
            <p>
            {transferBudget !== null
              ? `£${transferBudget.toLocaleString('en-GB')}`
              : 'Loading...'}
            </p>
          </div>

          <div className="summary-box">
            <h3>Current Season:</h3>
            <p>{currentSeason || 'Loading...'}</p>
          </div>

          <div className="summary-box">
            <h3>League Position:</h3>
            <p>1st</p>
          </div>

          <div className="summary-box">
            <h3>League Points:</h3>
            <p>0</p>
          </div>

        </div>
        <h1>{activeTab}</h1>

        {activeTab === 'Dashboard' && (
          <p>Welcome to your club dashboard.</p>
        )}

        {activeTab === 'Transfer Market' && (
          <p>Transfer Market content will go here.</p>
        )}

        {activeTab === 'Squad & Tactics' && (
          <p>Squad and Tactics content will go here.</p>
        )}

        {activeTab === 'Analytics' && (
          <p>Analytics content will go here.</p>
        )}
      </main>

    </div>
  )
}

export default Dashboard
