
function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <span className="ps-symbol">PS</span>
        <div>
          <h2>PlayStation</h2>
          <p>Gaming Centre</p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#games">Games</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>

        {/* Cart Button */}
        <button className="cart-button" onClick={onCartClick}>
          🛒 Cart ({cartCount})
        </button>

        <a href="#login" className="login-button">
          Login
        </a>
      </div>

    </nav>
  )
}

export default Navbar
