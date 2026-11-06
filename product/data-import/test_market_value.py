
import os
import requests
import json
import time
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
env_path = Path(__file__).with_name(".env")
load_dotenv(dotenv_path=env_path)

API_KEY = os.getenv("FOUS_API_KEY")

BASE_URL = "https://api.fous.com/v1/runs"

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

# Look up an individual player
payload = {
    "method": "transfermarkt.com/get_player_value",
    "input": {
        "player": "Andre Annous"
    }
}

response = requests.post(
    BASE_URL,
    headers=headers,
    json=payload,
    timeout=120
)

run = response.json()

# Wait if request is still processing
while response.status_code == 202:

    print("Request processing...")
    time.sleep(2)

    response = requests.get(
        f"{BASE_URL}/{run['id']}",
        headers=headers,
        timeout=120
    )

    run = response.json()

# Check response
if not response.ok:
    print("API Error:", response.status_code)
    print(response.text)
else:
    data = run.get("data", {})

    print("\nPLAYER:", data.get("name"))
    print("CLUB:", data.get("current_club"))
    print("PLAYER ID:", data.get("player_id"))
    print("CURRENCY:", data.get("currency"))
    print("MARKET VALUE:", data.get("current_market_value"))

    print("\nFULL RESPONSE:")
    print(json.dumps(data, indent=4))
