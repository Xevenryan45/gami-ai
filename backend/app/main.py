from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.brain.engine import GAMIEngine
from app.brain.providers.mock import MockProvider


app = FastAPI(
    title="GAMI",
    description="Your Personal Intelligence Partner",
    version="0.2.0"
)


# Allow our React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Initialize GAMI's brain
provider = MockProvider()
gami = GAMIEngine(provider)


# Define the incoming chat request
class ChatRequest(BaseModel):
    message: str = Field(min_length=1)
    conversation_history: list[dict[str, str]] = Field(
        default_factory=list
    )


@app.get("/")
async def home():
    return {
        "name": "GAMI",
        "message": "Hello. GAMI is online.",
        "status": "operational",
        "version": "0.2.0"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }


@app.post("/chat")
async def chat(request: ChatRequest):

    response = await gami.chat(
        user_message=request.message,
        conversation_history=request.conversation_history,
    )

    return {
        "response": response
    }
