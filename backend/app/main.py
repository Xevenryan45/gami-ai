
from fastapi import FastAPI

app = FastAPI(
    title="GAMI",
    description="Your Personal Intelligence Partner",
    version="0.1.0"
)


@app.get("/")
async def home():
    return {
        "name": "GAMI",
        "message": "Hello. GAMI is online.",
        "status": "operational",
        "version": "0.1.0"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }
