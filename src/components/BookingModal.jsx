
import { useState } from 'react'

function BookingModal({ station, onClose, onAddToCart }) {

  const [date, setDate] = useState('')
  const [time, setTime] = useState('10:00 AM')
  const [hours, setHours] = useState(1)

  if (!station) return null

  // Calculate total booking price
  const totalPrice = station.price * hours

  function handleAddToCart() {
    if (!date) {
      alert('Please select a booking date!')
      return
    }

    onAddToCart(station, hours)
    
    // Reset selections
    setDate('')
    setTime('10:00 AM')
    setHours(1)
  }

  return (
    <div className="modal-overlay">
      <div className="booking-modal">

        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <h2>Book Your Slot</h2>
        <h3>{station.name}</h3>
        <p>₹{station.price} / hour</p>

        {/* Date Selection */}
        <label>Select Date</label>
        <input
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Time Selection */}
        <label>Select Time</label>
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
        >
          <option>10:00 AM</option>
          <option>11:00 AM</option>
          <option>12:00 PM</option>
          <option>2:00 PM</option>
          <option>3:00 PM</option>
          <option>4:00 PM</option>
          <option>5:00 PM</option>
          <option>6:00 PM</option>
        </select>

        {/* Duration Selection */}
        <label>Select Duration</label>
        <div className="duration-selector">
          <button
            onClick={() => setHours(Math.max(1, hours - 1))}
          >
            −
          </button>

          <span>{hours} {hours === 1 ? 'Hour' : 'Hours'}</span>

          <button
            onClick={() => setHours(Math.min(5, hours + 1))}
          >
            +
          </button>
        </div>

        {/* Total Price */}
        <h3>Total: ₹{totalPrice}</h3>

        {/* Add to Cart */}
        <button
          className="add-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart — ₹{totalPrice}
        </button>

      </div>
    </div>
  )
}

export default BookingModal
