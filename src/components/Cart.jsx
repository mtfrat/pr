import { useState } from 'react'
import './Cart.css'

const Cart = ({ isOpen, onClose, items, onRemove, onUpdateQuantity }) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handleCheckout = () => {
    setIsCheckingOut(true)
    // Aquí se implementaría la integración con Mercado Pago
    // Por ahora solo simularemos el proceso
    setTimeout(() => {
      alert('Funcionalidad de checkout en desarrollo. Se implementará Mercado Pago próximamente.')
      setIsCheckingOut(false)
    }, 1000)
  }

  if (!isOpen) return null

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Carrito de Compras</h2>
          <button className="cart-close" onClick={onClose} aria-label="Cerrar carrito">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="cart-content">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M3 3h2l.4 2m0 0h13.2a1 1 0 0 1 .98 1.2l-1.6 8a1 1 0 0 1-.98.8H7.72m-.72-10l1.6 8m0 0a1.5 1.5 0 1 0 3 0m-3 0a1.5 1.5 0 1 0-3 0"/>
                </svg>
              </div>
              <p>Tu carrito está vacío</p>
              <button className="btn btn-primary" onClick={onClose}>
                Continuar Comprando
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} className="cart-item">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-details">
                      <h3 className="cart-item-name">{item.name}</h3>
                      <div className="cart-item-meta">
                        <span className="cart-item-size">Talle: {item.size}</span>
                        <span className="cart-item-color">Color: {item.color}</span>
                      </div>
                      <div className="cart-item-price">
                        ${item.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button 
                          className="quantity-btn"
                          onClick={() => onUpdateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          className="quantity-btn"
                          onClick={() => onUpdateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="remove-btn"
                        onClick={() => onRemove(item.id, item.size, item.color)}
                        aria-label="Eliminar del carrito"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3,6 5,6 21,6"></polyline>
                          <path d="m19,6v14a2,2 0 0,1-2,2H7a2,2 0 0,1-2-2V6m3,0V4a2,2 0 0,1,2-2h4a2,2 0 0,1,2,2v2"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="cart-total">
                    <span>Total: ${total.toLocaleString()}</span>
                  </div>
                  <div className="cart-shipping">
                    <small>* Envío calculado en el checkout</small>
                  </div>
                </div>
                
                <button 
                  className="btn btn-primary cart-checkout-btn"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? 'Procesando...' : 'Finalizar Compra'}
                </button>
                
                <button 
                  className="btn btn-secondary cart-continue-btn"
                  onClick={onClose}
                >
                  Continuar Comprando
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cart