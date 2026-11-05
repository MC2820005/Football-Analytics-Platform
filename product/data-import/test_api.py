
import os
import requests
from dotenv import load_dotenv

# Load API key from .env file
load_dotenv()

API_KEY = os.getenv("API_NINJAS_KEY")

# API Ninjas base URL
BASE_URL = "https://api.api-ninjas.com/v1"

# Request headers
headers = {
    "X-Api-Key": API_KEY
}

# Get Arsenal's current Premier League squad
params = {
    "league": "epl",
    "team": "ARS"
}

response = requests.get(
    f"{BASE_URL}/soccerplayers",
    headers=headers,
    params=params
)

# Check the response
if response.status_code == 200:

    players = response.json()

    print("API connection successful!")
    print("Number of Arsenal players:", len(players))

    for player in players:
        print(
            player.get("first_name"),
            player.get("last_name"),
            "-",
            player.get("position")
        )

else:
    print("Error:", response.status_code)
    print(response.text)

print("\nFull details of the first player:")
print(players[0])
