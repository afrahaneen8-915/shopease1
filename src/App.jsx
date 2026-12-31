
import { useState } from "react";

function App() {
  const [selectedStation, setSelectedStation] = useState(null);
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [duration, setDuration] = useState(1);
  const [extraController, setExtraController] = useState(false);
  const [message, setMessage] = useState("");

  const stations = [
    { id: 1, name: "PS5 Station 1", image: "/station1.jpg", price: 200 },
    { id: 2, name: "PS5 Station 2", image: "/station2.jpg", price: 200 },
    { id: 3, name: "PS5 Station 3", image: "/station3.jpg", price: 200 },
    { id: 4, name: "PS5 Station 4", image: "/station4.jpg", price: 200 },
    { id: 5, name: "PS5 Station 5", image: "/station5.jpg", price: 200 },
    { id: 6, name: "PS5 Station 6", image: "/station6.jpg", price: 200 },
  ];

  const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
  ];

  const controllerPrice = 50;

  const totalPrice = selectedStation
    ? selectedStation.price * duration +
      (extraController ? controllerPrice : 0)
    : 0;

  function openBooking(station) {
    setSelectedStation(station);
    setBookingDate("");
    setBookingTime("");
    setDuration(1);
    setExtraController(false);
    setShowModal(true);
    setMessage("");
  }

  function addToCart() {
    if (!bookingDate || !bookingTime) {
      setMessage("Please select a date and start time.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      station: selectedStation.name,
      date: bookingDate,
      time: bookingTime,
      duration: duration,
      controller: extraController,
      total: totalPrice,
    };

    setCart((previousCart) => [...previousCart, newBooking]);
    setShowModal(false);
    setMessage("Added to Cart!");
  }

  function removeFromCart(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          <span className="ps-symbol">PS</span>
          <div>
            <h2>PlayStation</h2>
            <p>Gaming Centre</p>
          </div>
        </div>

        <div className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#games">Games</a>
          <a href="#contact">Contact</a>
          <a className="login-btn" href="#login">Login</a>

          {/* Cart Button */}
          <button
            className="cart-btn"
            onClick={() => setShowCart(true)}
          >
            🛒 Cart
            <span className="cart-count">{cart.length}</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>
            Welcome to Our
            <br />
            <span>PlayStation Gaming Zone!</span>
          </h1>

          <p>Play. Book. Enjoy.</p>

          <a href="#games" className="book-btn">
            Book Your Slot →
          </a>
        </div>
      </section>

      {/* Gaming Stations Section */}
      <section className="stations" id="games">
        <h2>Our Gaming Stations</h2>
        <div className="station-line"></div>

        <div className="station-container">
          {stations.map((station) => (
            <div className="station-card" key={station.id}>
              <img src={station.image} alt={station.name} />

              <span className="station-logo">PS</span>

              <div className="station-info">
                <h3>{station.name}</h3>

                <span className="available">Available</span>

                <p className="station-price">
                  ₹{station.price}/hr • Up to 4 Players
                </p>

                <button
                  className="select-slot-btn"
                  onClick={() => openBooking(station)}
                >
                  Select Slot →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Information Section */}
      <section className="booking" id="booking">
        <h2>Ready to Play?</h2>
        <div className="booking-line"></div>
        <p className="booking-subtitle">
          Choose your favourite gaming station and reserve your preferred time slot.
        </p>
        <a href="#games" className="book-btn">
          Explore Stations →
        </a>
      </section>

      {/* About Us Section */}
      <section className="about" id="about">
        <div className="about-text">
          <h2>About Us</h2>
          <div className="about-line"></div>

          <p>
            We are a premier PlayStation gaming centre, offering
            the best gaming experience with modern setups,
            exciting games and easy slot booking!
          </p>
        </div>

        <div className="about-icon">🎮</div>

        <div className="about-features">
          <p>🟣 Top PS5 Setups</p>
          <p>🟣 Flexible Booking</p>
          <p>🟣 Fun for Everyone</p>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer" id="contact">
        <div className="footer-logo">
          <h2>PlayStation</h2>
          <p>Gaming Centre</p>
        </div>

        <div className="footer-contact">
          <p>Contact Us</p>
          <p>Phone: +91 98765 43210</p>
          <p>Email: playstation@example.com</p>
        </div>

        <div className="footer-social">
          <p>Follow Us</p>
          <span>Instagram</span>
          <span> | </span>
          <span>Facebook</span>
        </div>

        <div className="footer-bottom">
          <p>© 2026 PlayStation Gaming Centre. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Quick Booking Modal */}
      {showModal && selectedStation && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="booking-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <h2>Book Your Slot</h2>
            <p className="modal-station-name">{selectedStation.name}</p>

            <label>Select Date</label>
            <input
              type="date"
              value={bookingDate}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(event) => setBookingDate(event.target.value)}
            />

            <label>Select Start Time</label>
            <div className="time-slots">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  className={bookingTime === time ? "time-pill selected" : "time-pill"}
                  onClick={() => setBookingTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <label>Duration</label>
            <div className="duration-control">
              <button
                onClick={() => setDuration((value) => Math.max(1, value - 1))}
              >
                −
              </button>
              <span>{duration} {duration === 1 ? "hour" : "hours"}</span>
              <button
                onClick={() => setDuration((value) => Math.min(5, value + 1))}
              >
                +
              </button>
            </div>

            <label className="controller-option">
              <input
                type="checkbox"
                checked={extraController}
                onChange={(event) => setExtraController(event.target.checked)}
              />
              Add an extra controller (+₹50)
            </label>

            <div className="modal-total">
              <span>Total Amount</span>
              <strong>₹{totalPrice}</strong>
            </div>

            {message && <p className="booking-message">{message}</p>}

            <button className="add-cart-btn" onClick={addToCart}>
              Add to Cart — ₹{totalPrice}
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {showCart && (
        <div
          className="cart-overlay"
          onClick={() => setShowCart(false)}
        >
          <div
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Your Booking Cart ({cart.length})</h2>
              <button
                className="close-btn"
                onClick={() => setShowCart(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty. Select a station to get started!</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <h3>{item.station}</h3>
                      <p>Date: {item.date}</p>
                      <p>Time: {item.time}</p>
                      <p>Duration: {item.duration} hour(s)</p>
                      <p>
                        Extra controller: {item.controller ? "Yes" : "No"}
                      </p>
                      <strong>₹{item.total}</strong>

                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Subtotal</span>
                  <strong>₹{cartTotal}</strong>
                </div>

                <p className="checkout-note">
                  Checkout will be added in a future step.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Added to Cart Notification */}
      {message === "Added to Cart!" && !showModal && (
        <div className="cart-toast">
          ✓ Booking added to cart!
        </div>
      )}

    </div>
  );
}

export default App;
