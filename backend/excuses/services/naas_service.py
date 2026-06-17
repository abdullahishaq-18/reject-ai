import os
import requests


def get_no_reason():

    url = os.getenv("NAAS_API_URL")

    response = requests.get(url)

    response.raise_for_status()

    data = response.json()

    return data["reason"]