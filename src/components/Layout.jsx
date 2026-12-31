
import Navbar from './Navbar'

function Layout({ children, cartCount, onCartClick }) {
  return (
    <div className="website">
      <Navbar
        cartCount={cartCount}
        onCartClick={onCartClick}
      />
      {children}
    </div>
  )
}

export default Layout
