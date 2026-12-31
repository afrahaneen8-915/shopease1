
import { useState } from 'react'
import StationCard from '../components/StationCard'
import BookingModal from '../components/BookingModal'

function Home({ addToCart }) {
  const [selectedStation, setSelectedStation] = useState(null)

  const stations = [
    { id: 1, name: 'PS5 Station 1', image: '/station1.jpg', price: 200 },
    { id: 2, name: 'PS5 Station 2', image: '/station2.jpg', price: 200 },
    { id: 3, name: 'PS5 Station 3', image: '/station3.jpg', price: 200 },
    { id: 4, name: 'PS5 Station 4', image: '/station4.jpg', price: 200 },
    { id: 5, name: 'PS5 Station 5', image: '/station5.jpg', price: 200 },
    { id: 6, name: 'PS5 Station 6', image: '/station6.jpg', price: 200 },
  ]

  // Add the selected station and hours to the cart
  function handleBooking(station, hours) {
    addToCart(station, hours)
    setSelectedStation(null)
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="hero" id="home">
        <h1>Welcome to Our PlayStation Gaming Zone!</h1>
        <p>Play. Book. Enjoy.</p>
        <a href="#games">Book Your Slot</a>
      </section>

      {/* Gaming Stations Section */}
      <section className="stations" id="games">
        <h2>Our Gaming Stations</h2>

        <div className="station-grid">
          {stations.map(station => (
            <StationCard
              key={station.id}
              station={station}
              onBook={setSelectedStation}
            />
          ))}
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        station={selectedStation}
        onClose={() => setSelectedStation(null)}
        onAddToCart={handleBooking}
      />
    </main>
  )
}

export default Home
