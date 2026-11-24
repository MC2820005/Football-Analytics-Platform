import { useState } from 'react'
import './Dashboard.css'

interface DashboardProps {
  clubName: string
  clubLogo: string
  userEmail: string
}

function Dashboard({ clubName, clubLogo, userEmail }: DashboardProps) {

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
