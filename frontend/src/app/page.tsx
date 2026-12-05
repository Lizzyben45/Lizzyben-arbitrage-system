
"use client";

import { useEffect, useState } from "react";

const exchanges = [
  { name: "Binance", pair: "BTC/USDT", price: "$90,000.00", status: "Connected" },
  { name: "Bybit", pair: "BTC/USDT", price: "$90,400.00", status: "Connected" },
  { name: "OKX", pair: "BTC/USDT", price: "$90,250.00", status: "Connected" },
];

const opportunities = [
  { pair: "BTC/USDT", buy: "Binance", sell: "Bybit", spread: "0.44%", type: "Cross-exchange" },
  { pair: "ETH/USDT", buy: "OKX", sell: "Binance", spread: "0.31%", type: "Cross-exchange" },
  { pair: "BTC → ETH → USDT", buy: "Binance", sell: "Binance", spread: "0.18%", type: "Triangular" },
];

const activities = [
  { name: "Market monitoring started", detail: "System initialized", time: "Just now", status: "Active" },
  { name: "Exchange connections", detail: "3 exchanges configured", time: "Today", status: "Ready" },
  { name: "Arbitrage engine", detail: "Awaiting live market data", time: "Today", status: "Standby" },
];

export default function Home() {
  const [backendStatus, setBackendStatus] = useState("Checking...");

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch("/api/health", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Backend request failed");
        }

        const data = await response.json();

        setBackendStatus(
          data.status === "online" ? "Online" : "Unavailable"
        );
      } catch (error) {
        console.error("Backend connection error:", error);
        setBackendStatus("Offline");
      }
    }

    checkBackend();
  }, []);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">L</div>
          <div>
            <h2>LIZZYBEN</h2>
            <span>ARBITRAGE SYSTEM</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          <a className="nav-link active" href="#">▦ <span>Overview</span></a>
          <a className="nav-link" href="#">◈ <span>Exchanges</span></a>
          <a className="nav-link" href="#">⇄ <span>Arbitrage Opportunities</span></a>
          <a className="nav-link" href="#">⌁ <span>Trading History</span></a>
          <a className="nav-link" href="#">◉ <span>AI Intelligence</span></a>
        </nav>

        <div className="nav-label">MANAGEMENT</div>

        <nav className="navigation">
          <a className="nav-link" href="#">◇ <span>Risk Management</span></a>
          <a className="nav-link" href="#">⚙ <span>Settings</span></a>
        </nav>

        <div className="sidebar-bottom">
          <div className="system-indicator">
            <span
              className="status-dot"
              style={{
                backgroundColor:
                  backendStatus === "Online"
                    ? "#22c55e"
                    : backendStatus === "Checking..."
                      ? "#eab308"
                      : "#ef4444",
              }}
            ></span>

            <div>
              <strong>
                {backendStatus === "Online"
                  ? "Backend Connected"
                  : backendStatus === "Checking..."
                    ? "Checking Backend..."
                    : "Backend Offline"}
              </strong>

              <small>
                {backendStatus === "Online"
                  ? "FastAPI is responding"
                  : "Backend connection status"}
              </small>
            </div>
          </div>

          <div className="user-profile">
            <div className="avatar">L</div>
            <div>
              <strong>LAS Administrator</strong>
              <small>System Owner</small>
            </div>
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Overview</span>
            <h1>Dashboard Overview</h1>
          </div>

          <div className="topbar-right">
            <span className="environment-tag">DEMO ENVIRONMENT</span>
            <div className="notification">♧</div>
          </div>
        </header>

        <div className="welcome-section">
          <div>
            <h2>Welcome to Lizzyben Arbitrage System</h2>
            <p>Your intelligent cryptocurrency arbitrage command center.</p>
          </div>

          <span className="demo-badge">● Simulation mode</span>
        </div>

        <div className="stats-grid">
          <article className="stat-card">
            <div className="stat-heading">
              <span>Portfolio Balance</span>
              <span className="stat-icon">◈</span>
            </div>
            <h2>—</h2>
            <p>Awaiting account connection</p>
          </article>

          <article className="stat-card">
            <div className="stat-heading">
              <span>Today's Profit / Loss</span>
              <span className="stat-icon">↗</span>
            </div>
            <h2>—</h2>
            <p>Awaiting trading data</p>
          </article>

          <article className="stat-card">
            <div className="stat-heading">
              <span>Detected Opportunities</span>
              <span className="stat-icon">⌁</span>
            </div>
            <h2>0</h2>
            <p>No live market scan yet</p>
          </article>

          <article className="stat-card">
            <div className="stat-heading">
              <span>Active Trades</span>
              <span className="stat-icon">⇄</span>
            </div>
            <h2>0</h2>
            <p>No trades executed</p>
          </article>
        </div>

        <div className="section-heading">
          <div>
            <h2>Exchange Monitoring</h2>
            <p>Configured cryptocurrency exchanges</p>
          </div>
          <span className="muted-label">Sample display data</span>
        </div>

        <div className="exchange-grid">
          {exchanges.map((exchange) => (
            <article className="exchange-card" key={exchange.name}>
              <div className="exchange-top">
                <div className="exchange-avatar">
                  {exchange.name.charAt(0)}
                </div>

                <span className="connection-status">
                  <span className="status-dot"></span>
                  {exchange.status}
                </span>
              </div>

              <h3>{exchange.name}</h3>
              <p>{exchange.pair}</p>
              <div className="exchange-price">{exchange.price}</div>
              <small>Illustrative price · Not live</small>
            </article>
          ))}
        </div>

        <div className="data-grid">
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h2>Arbitrage Opportunities</h2>
                <p>Illustrative opportunities for interface preview</p>
              </div>
              <span className="panel-count">3 examples</span>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Trading Pair</th>
                    <th>Buy Exchange</th>
                    <th>Sell Exchange</th>
                    <th>Spread</th>
                  </tr>
                </thead>

                <tbody>
                  {opportunities.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <strong>{item.pair}</strong>
                        <small className="table-subtitle">{item.type}</small>
                      </td>
                      <td>{item.buy}</td>
                      <td>{item.sell}</td>
                      <td className="spread">{item.spread}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel activity-panel">
            <div className="panel-heading">
              <div>
                <h2>System Activity</h2>
                <p>Development activity overview</p>
              </div>
            </div>

            <div className="activity-list">
              {activities.map((activity, index) => (
                <div className="activity-item" key={index}>
                  <div className="activity-marker">●</div>

                  <div className="activity-details">
                    <strong>{activity.name}</strong>
                    <p>{activity.detail}</p>
                    <small>{activity.time}</small>
                  </div>

                  <span className="activity-status">{activity.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <footer className="footer">
          <span>© 2026 Lizzyben Arbitrage System</span>
          <span>Development Preview · No live trading enabled</span>
        </footer>
      </section>
    </main>
  );
}
