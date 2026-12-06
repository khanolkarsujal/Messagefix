
# ==================================
# TODO: IMPORTS
# ==================================

# TODO: Import FastAPI
# TODO: Import Pydantic BaseModel
# TODO: Import CORS middleware
# TODO: Import environment variable utilities
# TODO: Import Gemini SDK


# ==================================
# TODO: FASTAPI SETUP
# ==================================

# TODO: Initialize FastAPI application
# TODO: Configure CORS for frontend
# TODO: Add a basic health-check endpoint


# ==================================
# TODO: REQUEST AND RESPONSE MODELS
# ==================================

# TODO: Create request model containing original message
# TODO: Create response model containing corrected message
# TODO: Validate empty messages
# TODO: Set a reasonable maximum message length


# ==================================
# TODO: GEMINI CONFIGURATION
# ==================================

# TODO: Load GEMINI_API_KEY from environment variables
# TODO: Initialize Gemini client
# TODO: Handle missing API key configuration


# ==================================
# TODO: AI CORRECTION PROMPT
# ==================================

# TODO: Create a dedicated grammar correction prompt
# TODO: Correct spelling and grammar
# TODO: Improve sentence structure
# TODO: Preserve original meaning
# TODO: Preserve approximate original tone
# TODO: Avoid adding unnecessary information
# TODO: Return only the corrected message


# ==================================
# TODO: CORRECTION API
# ==================================

# TODO: Create POST endpoint /api/correct
# TODO: Accept original message from frontend
# TODO: Send correction prompt to Gemini
# TODO: Extract corrected text
# TODO: Return corrected message as JSON


# ==================================
# TODO: ERROR HANDLING
# ==================================

# TODO: Handle invalid input
# TODO: Handle Gemini API errors
# TODO: Handle timeout errors
# TODO: Return appropriate HTTP status codes
# TODO: Avoid exposing API keys or internal errors

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel 
import ollama

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],

)

class messageRequest(BaseModel):
    message : str 

SYSTEM = (
    "You are a text editor, not a chatbot. "
    "The user's text is inside <message> tags. Never reply to it or answer it. "
    "Fix the spelling and grammar, fill any missing words, and keep the same meaning and words. "
    "Output ONLY the corrected text."
)

@app.post("/fix")
def fix_message( req: messageRequest):
    result = ollama.chat(
        model="qwen3:8b",
        messages = [
            {"role" : "system" , "content": SYSTEM },
            {"role" : "user" , "content": f"<message>{req.message}</message>"},
        ],

        think = False,
        options = {"temperature" : 0},


    )

    return {"fixed" : result["message"]["content"].strip()}

