
import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import Cart from './components/Cart'

function App() {

  // Load saved cart items from localStorage
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('playstationCart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  const [showCart, setShowCart] = useState(false)

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem('playstationCart', JSON.stringify(cartItems))
  }, [cartItems])

  // Add selected station to cart
  function addToCart(station, hours) {
    const newItem = {
      id: Date.now(),
      name: station.name,
      price: station.price,
      hours: hours
    }

    setCartItems(prevItems => [...prevItems, newItem])
  }

  // Remove a booking
  function removeFromCart(id) {
    setCartItems(prevItems =>
      prevItems.filter(item => item.id !== id)
    )
  }

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.hours,
    0
  )

  return (
    <Layout
      cartCount={cartItems.length}
      onCartClick={() => setShowCart(true)}
    >
      <Home addToCart={addToCart} />

      {showCart && (
        <Cart
          cartItems={cartItems}
          totalPrice={totalPrice}
          onRemove={removeFromCart}
          onClose={() => setShowCart(false)}
        />
      )}
    </Layout>
  )
}

export default App
