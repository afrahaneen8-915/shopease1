
function Cart({ cartItems, totalPrice, onRemove, onClose }) {
  return (
    <div className="cart-overlay" onClick={onClose}>
      <div
        className="cart-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cart Header */}
        <div className="cart-header">
          <h2>My Booking Cart</h2>

          <button className="close-cart" onClick={onClose}>
            ✕
          </button>
        </div>

        <p className="cart-count">
          Total Bookings: {cartItems.length}
        </p>

        {/* Cart Items */}
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p className="empty-cart">
              Your cart is empty. Select a gaming station!
            </p>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-details">
                  <h3>{item.name}</h3>

                  <p>Price: ₹{item.price} / hour</p>
                  <p>Duration: {item.hours} hour(s)</p>

                  {item.date && <p>Date: {item.date}</p>}
                  {item.time && <p>Time: {item.time}</p>}

                  <h4>
                    Subtotal: ₹{item.price * item.hours}
                  </h4>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        <div className="cart-footer">
          <h3>Total: ₹{totalPrice}</h3>

          <button className="checkout-btn" disabled={cartItems.length === 0}>
            Proceed to Checkout
          </button>

          <button className="continue-btn" onClick={onClose}>
            Continue Booking
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
