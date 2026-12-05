
import ccxt
import asyncio


async def fetch_exchange_prices():
    exchanges = {
        "Binance": ccxt.binance(),
        "Bybit": ccxt.bybit(),
        "OKX": ccxt.okx(),
    }

    results = {}

    for name, exchange in exchanges.items():
        try:
            ticker = await asyncio.to_thread(
                exchange.fetch_ticker, "BTC/USDT"
            )

            results[name] = {
                "symbol": "BTC/USDT",
                "bid": ticker["bid"],
                "ask": ticker["ask"],
                "last": ticker["last"],
            }

        except Exception as error:
            results[name] = {
                "error": str(error)
            }

        finally:
            await asyncio.to_thread(exchange.close)

    return results
