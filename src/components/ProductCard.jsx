import { useState } from 'react'
import './ProductCard.css'

const ProductCard = ({ product, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [isLoading, setIsLoading] = useState(false)

  const handleAddToCart = () => {
    setIsLoading(true)
    const productToAdd = {
      ...product,
      color: selectedColor,
      size: selectedSize
    }
    
    setTimeout(() => {
      onAddToCart(productToAdd)
      setIsLoading(false)
    }, 300)
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-overlay">
          <div className="product-options">
            <div className="size-options">
              <label className="option-label">Talle:</label>
              <select 
                value={selectedSize} 
                onChange={(e) => setSelectedSize(e.target.value)}
                className="size-select"
              >
                {product.sizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
            
            <div className="color-options">
              <label className="option-label">Color:</label>
              <div className="color-swatches">
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`color-swatch ${selectedColor === color ? 'selected' : ''}`}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                    style={{
                      backgroundColor: 
                        color === 'Negro' ? '#000' :
                        color === 'Blanco' ? '#fff' :
                        color === 'Rojo' ? '#dc3545' :
                        color === 'Azul Marino' ? '#001f3f' :
                        color === 'Rosa' ? '#ff69b4' :
                        color === 'Crema' ? '#f5f5dc' :
                        color === 'Nude' ? '#deb887' :
                        color === 'Bordo' ? '#800020' :
                        color === 'Rosa Palo' ? '#f8bbd9' :
                        color === 'Champagne' ? '#f7e7ce' :
                        color === 'Azul Celeste' ? '#87ceeb' :
                        color === 'Lavanda' ? '#e6e6fa' :
                        color === 'Mint' ? '#98fb98' :
                        color === 'Coral' ? '#ff7f50' :
                        color === 'Amarillo' ? '#ffd700' :
                        color === 'Plateado' ? '#c0c0c0' :
                        color === 'Dorado' ? '#ffd700' :
                        color === 'Ivory' ? '#fffff0' :
                        color === 'Gris' ? '#808080' :
                        color === 'Emerald' ? '#50c878' :
                        color === 'Bronce' ? '#cd7f32' :
                        '#ccc'
                    }}
                  />
                ))}
              </div>
            </div>
            
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={isLoading}
            >
              {isLoading ? 'Agregando...' : 'Agregar al Carrito'}
            </button>
          </div>
        </div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">${product.price.toLocaleString()}</div>
        <div className="product-meta">
          <span className="selected-options">
            {selectedColor} • Talle {selectedSize}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProductCard