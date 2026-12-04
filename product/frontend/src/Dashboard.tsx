import { useEffect, useState } from 'react'
import './Dashboard.css'

interface DashboardProps {
  clubName: string
  clubLogo: string
  userEmail: string
  careerId: number
}

interface Club {
  id: number
  name: string
  logo: string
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
  // need access to the clubs id, names and their logos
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

  // Temporary league standings using placeholder positions and points
  const leagueStandings = clubs.map((club, index) => ({ // we map through all the clubs
    id: club.id,
    name: club.name,
    logo: club.logo,
    position: index + 1, // set initial league positions
    points: 0 // all teams initial league points are set to 0
  }))

  // Find the user's clubs position in the league
  const selectedClubPosition = leagueStandings.findIndex(
    team => team.name === clubName
  )

  const startIndex = Math.max(
    0, // ensure start index cannot be smaller than 0
    Math.min(selectedClubPosition - 2, leagueStandings.length - 5)
  ) // ensure that start index cannot be greater than 15 (as 20 teams in the league)
  // we retrieve the 5 teams to be display (typically the 2 teams above us, 2 teams below us and our team)
  const displayedTeams = leagueStandings.slice(startIndex, startIndex + 5)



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
        {/* Premier League Table */}
        <div className="league-table">

          {/* League heading */}
          <div className="league-table-header">
            <h2>🏆 Premier League</h2>
          </div>

          {/* Table column headings */}
          <div className="league-table-columns">
            <span>Pos</span>
            <span>Club</span>
            <span>Pts</span>
          </div>

          {/* Five league teams to be Displayed */}
          {displayedTeams.map(team => (
            <div
              key={team.id}
              className={`league-table-row ${
                team.name === clubName ? 'selected-club' : ''
              }`}
            >
              <span className="league-position">
                {team.position}
              </span>

              <div className="league-club">
                <img src={team.logo} alt={team.name} />
                <span>{team.name}</span>
              </div>

              <span className="league-points">
                {team.points}
              </span>

            </div>
          ))}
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
