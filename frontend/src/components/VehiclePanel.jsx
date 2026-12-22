
function VehiclePanel({ vehicles }) {

  

  return (
    <div className="panel vehicle-panel">

      <h2>Vehicle Monitoring</h2>

      <div className="vehicle-list">

        {vehicles.map(vehicle => (

          <div className="vehicle-row" key={vehicle.id}>

            <div>
              <h3>{vehicle.name}</h3>
              <span>Speed: {vehicle.speed} km/h</span>
            </div>

            <span className={
              vehicle.status === 'Delayed'
                ? 'vehicle-delayed'
                : 'vehicle-ontime'
            }>
              {vehicle.status}
            </span>

          </div>

        ))}

      </div>

    </div>
  )
}

export default VehiclePanel
