import { useState } from 'react'
import './Header.css'

const Header = ({ onNavigate, currentPage, cartItemsCount, onCartToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigation = [
    { id: 'home', label: 'Inicio', href: '#' },
    { id: 'collection', label: 'Colección', href: '#' },
    { id: 'size-guide', label: 'Talles & Consultas', href: '#' },
    { id: 'contact', label: 'Contacto', href: '#' }
  ]

  const handleNavClick = (pageId) => {
    onNavigate(pageId)
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className="header-center">
          <button 
            className="logo"
            onClick={() => handleNavClick('home')}
          >
            PATRICIA ROTONDO
          </button>
        </div>

        <div className="header-right">
          <button 
            className="cart-btn"
            onClick={onCartToggle}
            aria-label="Carrito de compras"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 3h2l.4 2m0 0h13.2a1 1 0 0 1 .98 1.2l-1.6 8a1 1 0 0 1-.98.8H7.72m-.72-10l1.6 8m0 0a1.5 1.5 0 1 0 3 0m-3 0a1.5 1.5 0 1 0-3 0"/>
            </svg>
            {cartItemsCount > 0 && (
              <span className="cart-count">{cartItemsCount}</span>
            )}
          </button>
        </div>

        <nav className={`main-nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            {navigation.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
