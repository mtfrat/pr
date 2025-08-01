import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Collection from './pages/Collection'
import SizeGuide from './pages/SizeGuide'
import Contact from './pages/Contact'
import Cart from './components/Cart'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => 
      item.id === product.id && 
      item.size === product.size && 
      item.color === product.color
    )
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id && 
        item.size === product.size && 
        item.color === product.color
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId, size, color) => {
    setCartItems(cartItems.filter(item => 
      !(item.id === productId && item.size === size && item.color === color)
    ))
  }

  const updateQuantity = (productId, size, color, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId, size, color)
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId && 
        item.size === size && 
        item.color === color
          ? { ...item, quantity: newQuantity }
          : item
      ))
    }
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} addToCart={addToCart} />
      case 'collection':
        return <Collection onNavigate={setCurrentPage} addToCart={addToCart} />
      case 'size-guide':
        return <SizeGuide />
      case 'contact':
        return <Contact />
      default:
        return <Home onNavigate={setCurrentPage} addToCart={addToCart} />
    }
  }

  return (
    <div className="App">
      <Header 
        onNavigate={setCurrentPage} 
        currentPage={currentPage}
        cartItemsCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
      />
      
      <main className="main-content">
        {renderPage()}
      </main>
      
      <Footer onNavigate={setCurrentPage} />
      
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  )
}

export default App
