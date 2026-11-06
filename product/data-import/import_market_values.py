
import os
import requests
import psycopg2
import time
import unicodedata
import re

from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).with_name(".env"))

API_KEY = os.getenv("FOUS_API_KEY")

# Currency conversion
EUR_TO_GBP = 0.83393

# Connect to database
db = psycopg2.connect(
    host=os.getenv("DB_HOST"),
    port=os.getenv("DB_PORT"),
    database=os.getenv("DB_NAME"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD")
)

cursor = db.cursor()

# Retrieve all players
cursor.execute("""
    SELECT player_id, first_name, last_name
    FROM players
""")

players = cursor.fetchall()

# Create player lookup
player_lookup = {}

for player_id, first_name, last_name in players:
    name = f"{first_name} {last_name}"
    name = unicodedata.normalize("NFKD", name)
    name = "".join(c for c in name if not unicodedata.combining(c))
    name = re.sub(r"[^a-zA-Z0-9]", "", name).lower()

    player_lookup[name] = player_id

# Premier League clubs
clubs = [
    "Arsenal", "Aston Villa", "AFC Bournemouth", "Brentford",
    "Brighton & Hove Albion", "Chelsea", "Coventry City",
    "Crystal Palace", "Everton", "Fulham", "Hull City",
    "Ipswich Town", "Leeds United", "Liverpool", "Manchester City",
    "Manchester United", "Newcastle United", "Nottingham Forest",
    "Sunderland", "Tottenham Hotspur"
]

updated = 0
unmatched = []

# Retrieve squads
for club in clubs:

    print(f"\nRetrieving {club}...")

    response = requests.post(
        "https://api.fous.com/v1/runs",
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "method": "transfermarkt.com/get_club_squad",
            "input": {
                "club": club,
                "season": "2026/27"
            }
        },
        timeout=120
    )

    if response.status_code not in (200, 202):
        print(f"Error retrieving {club}: {response.text}")
        continue

    result = response.json()

    while response.status_code == 202:
        time.sleep(2)

        response = requests.get(
            f"https://api.fous.com/v1/runs/{result['id']}",
            headers={"Authorization": f"Bearer {API_KEY}"},
            timeout=120
        )

        if not response.ok:
            break

        result = response.json()

    if not response.ok:
        print(f"Error retrieving {club}")
        continue

    data = result.get("data", {})

    if not isinstance(data, dict):
      print(f"No valid squad data returned for {club}. Skipping...")
      continue

    if data.get("currency") != "EUR":
        print("Unexpected currency. Skipping club.")
        continue

    for player in data.get("players", []):

        name = player.get("name", "")
        value = player.get("market_value")

        normalised_name = unicodedata.normalize("NFKD", name)
        normalised_name = "".join(
            c for c in normalised_name
            if not unicodedata.combining(c)
        )
        normalised_name = re.sub(
            r"[^a-zA-Z0-9]", "", normalised_name
        ).lower()

        player_id = player_lookup.get(normalised_name)

        if not player_id:
            unmatched.append(name)
            continue

        if value is None:
            continue

        value_gbp = round(value * EUR_TO_GBP, 2)

        cursor.execute("""
            UPDATE players
            SET market_value = %s
            WHERE player_id = %s
            AND market_value IS NULL
        """, (value_gbp, player_id))

        if cursor.rowcount > 0:
            updated += 1
            print(f"{name}: £{value_gbp:,.2f}")

    db.commit()
    time.sleep(1)

cursor.close()
db.close()

print("\nMARKET VALUE IMPORT COMPLETED!")
print("Players updated:", updated)
print("Unmatched players:", len(set(unmatched)))

if unmatched:
    print("\nUnmatched players:")
    for name in sorted(set(unmatched)):
        print("-", name)