import os
import json
import time

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
from google.genai import errors, types

load_dotenv()

app = FastAPI(title="BriefReady API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ClientMessage(BaseModel):
    message: str


api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env file")


client = genai.Client(
    api_key=api_key,
    http_options=types.HttpOptions(timeout=60000)
)


@app.get("/")
def home():
    return {
        "message": "Welcome to BriefReady API",
        "status": "Backend is running successfully"
    }


@app.post("/analyze")
def analyze(data: ClientMessage):

    if not data.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Client message cannot be empty"
        )

    prompt = f"""
    You are BriefReady, an AI assistant helping freelancers
    understand client project requirements.

    Analyze this client message:

    {data.message}

    Return four categories:
    - clear: Explicit requirements
    - unclear: Vague requirements
    - missing: Important missing information
    - questions: Questions to ask the client

    Return ONLY valid JSON:

    {{
        "clear": [],
        "unclear": [],
        "missing": [],
        "questions": []
    }}

    Keep each item short and relevant.
    Do not invent requirements.
    """

    start_time = time.perf_counter()

    for attempt in range(2):

        try:
            print(f"Gemini request: attempt {attempt + 1}")

            response = client.models.generate_content(
                model="gemini-3.5-flash",
                contents=prompt,
                config={
                    "response_mime_type": "application/json",
                    "max_output_tokens": 2048
                }
            )

            result = json.loads(response.text)

            elapsed = time.perf_counter() - start_time

            print(f"Analysis completed in {elapsed:.2f} seconds!")

            return {
                "message": data.message,
                "clear": result.get("clear", []),
                "unclear": result.get("unclear", []),
                "missing": result.get("missing", []),
                "questions": result.get("questions", [])
            }

        except errors.APIError as e:

            print(f"Gemini Error: {e}")

            if e.code in (429, 500, 503, 504):

                if attempt == 0:
                    print("Retrying in 1 second...")
                    time.sleep(1)
                    continue

                raise HTTPException(
                    status_code=503,
                    detail="Gemini is busy. Please try again."
                )

            raise HTTPException(
                status_code=502,
                detail="Gemini API request failed."
            )

        except Exception as e:

            print(f"Analysis Error: {e}")

            raise HTTPException(
                status_code=500,
                detail="AI analysis failed. Please try again."
            )