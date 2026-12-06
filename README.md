# Messagefix

An AI-powered writing tool that fixes the spelling and grammar of your message while keeping your original words, meaning, and tone. It runs fully on your own computer with a local AI model, so no API key is needed and your messages never leave your machine.

## Problem

Messages written quickly are full of typos, missing words, and broken grammar. Pasting them into a general chatbot often makes things worse: the AI replies to the message instead of fixing it, or rewrites it into something that no longer sounds like you.

## Solution

Messagefix sends your message to a local AI model with strict editing rules. The model acts as an editor, not a chatbot. It fixes spelling and grammar, fills missing words, and returns only the corrected message in your own words.

## Features

- Type or paste a message and click **Fix my message**
- The Fix button stays disabled until there is text
- The corrected message appears in an output box
- One-click **Copy** button with a "Copied!" confirmation
- Runs 100% locally with Ollama

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Python, FastAPI
- **AI:** Ollama with the `qwen3:8b` model

## Project Structure

```
messagefix ai/
├── index.html     # Page layout
├── style.css      # Styling
├── script.js      # Button logic and API call
├── main.py        # FastAPI server and AI prompt
└── README.md
```

## Installation

1. Install [Ollama](https://ollama.com) and download the model:

   ```
   ollama pull qwen3:8b
   ```

2. Install the Python packages:

   ```
   pip install fastapi uvicorn ollama
   ```

## Configuration

No API key is needed. To use a different model, change `model="qwen3:8b"` in `main.py` to any model from `ollama list`.

## Running the Application

1. Make sure Ollama is running.
2. Start the server from the project folder:

   ```
   uvicorn main:app --reload
   ```

3. Open `index.html` in your browser.
4. Type a message and click **Fix my message**.

To test the API alone, open `http://localhost:8000/docs`.

## Screenshots

<!-- Add a screenshot of the app here -->

## Future Scope

- A second "better message" mode that rewrites the whole message more clearly
- Character counter and a maximum message length
- Loading indicator and friendlier error messages
- Choose the AI model from the page
