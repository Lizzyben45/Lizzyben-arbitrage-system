
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from market_data import fetch_exchange_prices


app = FastAPI(
    title="Lizzyben Arbitrage System API",
    description="Backend API for our automated arbitrage trading system",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "application": "Lizzyben Arbitrage System",
        "message": "Backend is running successfully"
    }


@app.get("/api/market-data")
async def get_market_data():
    prices = await fetch_exchange_prices()

    return {
        "status": "success",
        "data": prices
    }
