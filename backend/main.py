from fastapi.middleware.cors import CORSMiddleware
import os
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import uvicorn

# Get environment variables with defaults
HOST = os.getenv('HOST', '0.0.0.0')
PORT = int(os.getenv('PORT', '8000'))
FRONTEND_ORIGIN = os.getenv('FRONTEND_ORIGIN', 'http://localhost:3000')

# Define Pydantic models for request/response schemas
class Console(BaseModel):
    id: int
    name: str
    release_year: int
    specs: str

# In-memory storage for consoles
consoles = [
    Console(id=1, name='PS1', release_year=1994, specs='32-bit RISC CPU, 2MB RAM'),
    Console(id=2, name='PS2', release_year=2000, specs='128-bit Emotion Engine, 32MB RAM'),
    Console(id=3, name='PS3', release_year=2006, specs='3.2 GHz Cell Broadband Engine, 256MB RAM'),
    Console(id=4, name='PS4', release_year=2013, specs='x86-64 AMD Jaguar 8-core, 8GB RAM'),
    Console(id=5, name='PS5', release_year=2020, specs='AMD Zen 2 8-core, 16GB RAM'),
]

# Create FastAPI app
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define routes
@app.get('/consoles')
def get_consoles():
    try:
        return consoles
    except Exception as e:
        return JSONResponse({'error': str(e)}, status_code=500)

@app.get('/consoles/{console_id}')
def get_console(console_id: int):
    try:
        console = next((c for c in consoles if c.id == console_id), None)
        if console:
            return console
        else:
            return JSONResponse({'error': 'Console not found'}, status_code=404)
    except Exception as e:
        return JSONResponse({'error': str(e)}, status_code=500)

@app.post('/consoles')
def create_console(console: Console):
    try:
        consoles.append(console)
        return console
    except Exception as e:
        return JSONResponse({'error': str(e)}, status_code=500)

@app.put('/consoles/{console_id}')
def update_console(console_id: int, console: Console):
    try:
        existing_console = next((c for c in consoles if c.id == console_id), None)
        if existing_console:
            existing_console.name = console.name
            existing_console.release_year = console.release_year
            existing_console.specs = console.specs
            return existing_console
        else:
            return JSONResponse({'error': 'Console not found'}, status_code=404)
    except Exception as e:
        return JSONResponse({'error': str(e)}, status_code=500)

@app.delete('/consoles/{console_id}')
def delete_console(console_id: int):
    try:
        console = next((c for c in consoles if c.id == console_id), None)
        if console:
            consoles.remove(console)
            return JSONResponse({'message': 'Console deleted'}, status_code=200)
        else:
            return JSONResponse({'error': 'Console not found'}, status_code=404)
    except Exception as e:
        return JSONResponse({'error': str(e)}, status_code=500)

# Run uvicorn server
if __name__ == '__main__':
    uvicorn.run(app, host=HOST, port=PORT)