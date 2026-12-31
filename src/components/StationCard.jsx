
function StationCard({ station, onBook }) {
  return (
    <div className="station-card">

      {/* Station Image */}
      <img
        src={station.image}
        alt={station.name}
        className="station-image"
      />

      {/* Station Details */}
      <div className="station-info">

        <h3>{station.name}</h3>

        <p className="station-price">
          ₹{station.price} / hour
        </p>

        <p className="station-specs">
          Up to 4 Players
        </p>

        <span className="availability">
          <span className="status-dot"></span>
          Available
        </span>

        {/* Select Slot Button */}
        <button
          className="select-slot-btn"
          onClick={() => onBook(station)}
        >
          Select Slot →
        </button>

      </div>
    </div>
  )
}

export default StationCard
