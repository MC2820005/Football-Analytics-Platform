import os
import requests
import psycopg2
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables from .env
env_path = Path(__file__).with_name(".env")
load_dotenv(dotenv_path=env_path)

API_KEY = os.getenv("API_NINJAS_KEY")

# API Ninjas settings
BASE_URL = "https://api.api-ninjas.com/v1"
headers = {
    "X-Api-Key": API_KEY
}

# PostgreSQL database connection
db = psycopg2.connect(
    host=os.getenv("DB_HOST"),
    port=os.getenv("DB_PORT"),
    database=os.getenv("DB_NAME"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD")
)

cursor = db.cursor()

# Premier League clubs
clubs = [
    "Arsenal",
    "Aston Villa",
    "AFC Bournemouth",
    "Brentford",
    "Brighton & Hove Albion",
    "Chelsea",
    "Coventry City",
    "Crystal Palace",
    "Everton",
    "Fulham",
    "Hull City",
    "Ipswich Town",
    "Leeds United",
    "Liverpool",
    "Manchester City",
    "Manchester United",
    "Newcastle United",
    "Nottingham Forest",
    "Sunderland",
    "Tottenham Hotspur"
]

# Retrieve existing clubs and their database IDs
cursor.execute("SELECT club_id, club_name FROM clubs")

club_ids = {
    club_name: club_id
    for club_id, club_name in cursor.fetchall()
}

# Retrieve existing players to prevent duplicates
cursor.execute("""
    SELECT first_name, last_name, club_id
    FROM players
""")

existing_players = {
    (first.lower(), last.lower(), club_id)
    for first, last, club_id in cursor.fetchall()
}

# Counters
total_inserted = 0
total_skipped = 0

# Retrieve and insert players for each club
for club in clubs:
    if club not in club_ids:
        print(f"\nClub not found in database: {club}")
        continue
    club_id = club_ids[club]
    params = {
        "league": "epl",
        "team": club
    }
    response = requests.get(
        f"{BASE_URL}/soccerplayers",
        headers=headers,
        params=params,
        timeout=30
    )
    if response.status_code != 200:
        print(f"\nError retrieving {club}: {response.status_code}")
        print(response.text)
        continue
    players = response.json()
    inserted = 0

    for player in players:
        first_name = player.get("first_name")
        last_name = player.get("last_name")
        position = player.get("position")
        date_of_birth = player.get("birth_date")
        nationality = player.get("nationality")
        # Skip players without a name
        if not first_name or not last_name:
            continue
        # Check whether the player already exists
        player_key = (
            first_name.lower(),
            last_name.lower(),
            club_id
        )
        if player_key in existing_players:
            total_skipped += 1
            continue
        # Insert player into PostgreSQL
        cursor.execute("""
            INSERT INTO players (
                club_id,
                first_name,
                last_name,
                position,
                date_of_birth,
                nationality,
                market_value
            )
            VALUES (%s, %s, %s, %s, %s, %s, NULL)
        """, (
            club_id,
            first_name,
            last_name,
            position,
            date_of_birth,
            nationality
        ))
        existing_players.add(player_key)
        inserted += 1
        total_inserted += 1
        
    print(f"{club}: {inserted} players inserted")

# Save changes to PostgreSQL
db.commit()

# Display final results
print("\n--------------------------------")
print("PLAYER IMPORT COMPLETED!")
print("--------------------------------")
print("Players inserted:", total_inserted)
print("Existing players skipped:", total_skipped)

# Close database connection
cursor.close()
db.close()
