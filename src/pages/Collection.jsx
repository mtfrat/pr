import { useState } from 'react'
import './Collection.css'
import ProductCard from '../components/ProductCard'
import { products, categories, getProductsByCategory } from '../data/products'

const Collection = ({ addToCart }) => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [priceRange, setPriceRange] = useState([0, 100000])

  const filteredProducts = () => {
    let filtered = activeCategory === 'all' 
      ? products 
      : getProductsByCategory(activeCategory)
    
    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )
    
    // Sort products
    switch(sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price)
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price)
      case 'name':
      default:
        return filtered.sort((a, b) => a.name.localeCompare(b.name))
    }
  }

  const handlePriceRangeChange = (e) => {
    const value = parseInt(e.target.value)
    setPriceRange([0, value])
  }

  return (
    <div className="collection">
      <div className="collection-header">
        <div className="container">
          <h1>Nuestra Colección</h1>
          <p>Descubre cada pieza única de alta costura, diseñada para momentos especiales</p>
        </div>
      </div>

      <div className="collection-content">
        <div className="container-wide">
          <div className="collection-layout">
            {/* Sidebar with filters */}
            <aside className="collection-sidebar">
              <div className="filters">
                <div className="filter-section">
                  <h3>Categorías</h3>
                  <div className="category-filters">
                    <button
                      className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
                      onClick={() => setActiveCategory('all')}
                    >
                      Todas las Piezas ({products.length})
                    </button>
                    {categories.map(category => {
                      const count = getProductsByCategory(category.id).length
                      return (
                        <button
                          key={category.id}
                          className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                          onClick={() => setActiveCategory(category.id)}
                        >
                          {category.name} ({count})
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="filter-section">
                  <h3>Ordenar por</h3>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-select"
                  >
                    <option value="name">Nombre A-Z</option>
                    <option value="price-low">Precio: Menor a Mayor</option>
                    <option value="price-high">Precio: Mayor a Menor</option>
                  </select>
                </div>

                <div className="filter-section">
                  <h3>Rango de Precio</h3>
                  <div className="price-filter">
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="5000"
                      value={priceRange[1]}
                      onChange={handlePriceRangeChange}
                      className="price-range"
                    />
                    <div className="price-labels">
                      <span>$0</span>
                      <span>${priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="filter-section">
                  <h3>Información</h3>
                  <div className="info-content">
                    <div className="info-item">
                      <h4>Envío Gratuito</h4>
                      <p>En compras superiores a $80.000</p>
                    </div>
                    <div className="info-item">
                      <h4>Atención Personalizada</h4>
                      <p>Consulta por ajustes y modificaciones</p>
                    </div>
                    <div className="info-item">
                      <h4>Garantía de Calidad</h4>
                      <p>Materiales premium y confección artesanal</p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main content area */}
            <main className="collection-main">
              <div className="collection-toolbar">
                <div className="results-info">
                  <span>{filteredProducts().length} productos encontrados</span>
                </div>
                
                <div className="view-options">
                  <button className="view-btn active" aria-label="Vista de cuadrícula">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7"></rect>
                      <rect x="14" y="3" width="7" height="7"></rect>
                      <rect x="14" y="14" width="7" height="7"></rect>
                      <rect x="3" y="14" width="7" height="7"></rect>
                    </svg>
                  </button>
                </div>
              </div>

              {activeCategory !== 'all' && (
                <div className="category-info">
                  <h2>{categories.find(cat => cat.id === activeCategory)?.name}</h2>
                  <p>{categories.find(cat => cat.id === activeCategory)?.description}</p>
                </div>
              )}

              <div className="products-grid">
                {filteredProducts().length > 0 ? (
                  filteredProducts().map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={addToCart}
                    />
                  ))
                ) : (
                  <div className="no-products">
                    <div className="no-products-icon">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                      </svg>
                    </div>
                    <h3>No se encontraron productos</h3>
                    <p>Intenta ajustar los filtros o explorar otras categorías</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        setActiveCategory('all')
                        setPriceRange([0, 100000])
                        setSortBy('name')
                      }}
                    >
                      Ver Todos los Productos
                    </button>
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Collection