from fastapi import FastAPI
from fastapi.responses import FileResponse #sends files (MP3s, PDFs, images) as a stream, not as raw bytes in JSON
from fastapi.middleware.cors import CORSMiddleware #allows your React app (running on another port) to talk to this backend
import os


app = FastAPI()


# Allow React to talk to backend
app.add_middleware(
     CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

MUSIC_DIR = "music"

@app.get("/")
def root():
    return {"message": "Backend is running"}

@app.get("/songs")
def get_songs():
    return [{
          "id": 1,
        "title": "Zen",
        "artist": "Zennie",
        "stream_url": "http://localhost:8000/stream/1"
    }]

@app.get("/stream/{song_id}")
def stream_songs(song_id:int):
    file_path = os.path.join(MUSIC_DIR,"JENNIE_-_ZEN_Official_Video_48KBPS.mp3")
    return FileResponse(file_path,media_type = 'audio/mpeg')