import { useState, useEffect } from 'react'
import { vehicles as initialVehicles } from './data/vehicles'
import VehiclePanel from './components/VehiclePanel'
import TransitMap from './components/TransitMap'
import './App.css'

function App() {
  const [vehicleData, setVehicleData] = useState(initialVehicles)

useEffect(() => {
  const interval = setInterval(() => {
    setVehicleData(prevVehicles =>
      prevVehicles.map(vehicle => ({
        ...vehicle,
        position: [
          vehicle.position[0] + 0.0005,
          vehicle.position[1] + 0.0005
        ]
      }))
    )
  }, 2000)

  return () => clearInterval(interval)
}, [])
  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>TRANSITMIND<span> AI</span></h2>

        <nav>
          <a className="active">Dashboard</a>
          <a>Live Tracking</a>
          <a>Route Analysis</a>
          <a>Traffic Insights</a>
          <a>Predictions</a>
          <a>Settings</a>
        </nav>

        <div className="sidebar-footer">
          Intelligent Transit System
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your intelligent transit control center.</p>
          </div>
          <div className="status">● System Online</div>
        </header>

        {/* Statistics */}
        <section className="stats">

          <div className="stat-card">
            <p>Total Vehicles</p>
            <h2>--</h2>
            <span>Vehicles monitored</span>
          </div>

          <div className="stat-card">
            <p>Active Routes</p>
            <h2>--</h2>
            <span>Routes being tracked</span>
          </div>

          <div className="stat-card">
            <p>Traffic Status</p>
            <h2>--</h2>
            <span>Current traffic level</span>
          </div>

          <div className="stat-card">
            <p>Predicted Delays</p>
            <h2>--</h2>
            <span>AI-based predictions</span>
          </div>

        </section>

        {/* Main dashboard area */}
        <section className="dashboard-grid">

          <div className="panel map-panel">
            <h2>Live Transit Map</h2>
            <TransitMap vehicles={vehicleData} />
            <VehiclePanel vehicles={vehicleData} />
          </div>

          <div className="panel">
            <h2>Traffic Overview</h2>
            <div className="empty-state">
              Traffic analytics will appear here.
            </div>
          </div>

          <div className="panel">
            <h2>AI Insights</h2>
            <div className="empty-state">
              AI-generated transit insights will appear here.
            </div>
          </div>

        </section>

      </main>
    </div>
  )
}

export default App
