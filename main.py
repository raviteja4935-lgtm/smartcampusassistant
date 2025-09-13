from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import sqlite3

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB = "campus.db"

def query_db(query, params=()):
    conn = sqlite3.connect(DB)
    cursor = conn.cursor()
    cursor.execute(query, params)
    result = cursor.fetchall()
    conn.close()
    return result

@app.get("/")
def home():
    return {"message": "Smart Campus Assistant API Running"}

@app.get("/ask")
def ask_bot(query: str):
    query_lower = query.lower()

    if "schedule" in query_lower:
        data = query_db("SELECT course, time, room FROM schedule")
        return {"answer": "Here are the schedules:", "data": data}

    elif "dining" in query_lower or "food" in query_lower:
        data = query_db("SELECT name, hours FROM dining")
        return {"answer": "Dining options available:", "data": data}

    elif "library" in query_lower:
        data = query_db("SELECT service, hours FROM library")
        return {"answer": "Library services:", "data": data}

    elif "admin" in query_lower or "procedure" in query_lower:
        data = query_db("SELECT procedure, contact FROM admin")
        return {"answer": "Administrative procedures:", "data": data}

    else:
        return {"answer": "Sorry, I couldn’t find info on that. Try asking about schedule, dining, library, or admin."}
