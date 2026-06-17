import json
import os

from google import genai


def rewrite_excuse(scenario, reason):

    client = genai.Client(
        api_key=os.getenv("GEMINI_API_KEY")
    )

    prompt = f"""
You are Rejectify AI.

Scenario:
{scenario}

Base excuse:
{reason}

Generate 5 contextual excuses.

Requirements:

- Use BOTH the scenario and base excuse.
- Keep each under 20 words.
- Make them realistic.
- Return ONLY valid JSON.
- No markdown.
- No explanation.

Return exactly:

{{
"professional":"",
"funny":"",
"corporate":"",
"student":"",
"passive_aggressive":""
}}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    text = response.text.strip()

    return json.loads(text)