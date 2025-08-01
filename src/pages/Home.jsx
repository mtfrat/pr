import { useState } from 'react'
import './Home.css'
import ProductCard from '../components/ProductCard'
import { featuredProducts, categories } from '../data/products'

const Home = ({ onNavigate, addToCart }) => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&h=700&fit=crop&crop=center&q=80",
      title: "Nueva Colección 2024",
      subtitle: "Elegancia Atemporal",
      description: "Descubre nuestra más reciente colección de alta costura, donde cada pieza cuenta una historia de sofisticación y belleza."
    },
    {
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200&h=700&fit=crop&crop=center&q=80",
      title: "Diseños Únicos",
      subtitle: "Creados para Ti",
      description: "Cada vestido es una obra de arte, diseñada meticulosamente para realzar tu belleza natural y elegancia única."
    },
    {
      image: "https://images.unsplash.com/photo-1566479179817-c0e0adc53e94?w=1200&h=700&fit=crop&crop=center&q=80",
      title: "Alta Costura",
      subtitle: "Tradición & Modernidad",
      description: "Fusionamos técnicas tradicionales de costura con diseños contemporáneos para crear piezas verdaderamente excepcionales."
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-slider">
          {heroSlides.map((slide, index) => (
            <div 
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="hero-overlay">
                <div className="hero-content">
                  <div className="hero-text">
                    <h1 className="hero-title">{slide.title}</h1>
                    <h2 className="hero-subtitle">{slide.subtitle}</h2>
                    <p className="hero-description">{slide.description}</p>
                    <button 
                      className="btn btn-primary hero-btn"
                      onClick={() => onNavigate('collection')}
                    >
                      Explorar Colección
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <button className="hero-nav hero-prev" onClick={prevSlide} aria-label="Anterior">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          <button className="hero-nav hero-next" onClick={nextSlide} aria-label="Siguiente">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9,18 15,12 9,6"></polyline>
            </svg>
          </button>
          
          <div className="hero-indicators">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`hero-indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Ir a slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Explora Nuestras Categorías</h2>
            <p>Encuentra la pieza perfecta para cada ocasión especial</p>
          </div>
          
          <div className="categories-grid">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <div className="category-image">
                  <img 
                    src={`https://images.unsplash.com/photo-1${category.id === 'vestidos-largos' ? '566479179817-c0e0adc53e94' : 
                         category.id === 'vestidos-cortos' ? '572804013309-59a88b7e92f1' :
                         category.id === 'tops' ? '554568218-0f1715e72254' : 
                         '594633312681-425c7b97ccd1'}?w=400&h=500&fit=crop&crop=center&q=80`}
                    alt={category.name}
                  />
                  <div className="category-overlay">
                    <div className="category-content">
                      <h3>{category.name}</h3>
                      <p>{category.description}</p>
                      <button 
                        className="btn btn-secondary"
                        onClick={() => onNavigate('collection')}
                      >
                        Ver Más
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Piezas Destacadas</h2>
            <p>Nuestra selección especial de diseños únicos</p>
          </div>
          
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart}
              />
            ))}
          </div>
          
          <div className="section-footer">
            <button 
              className="btn btn-primary"
              onClick={() => onNavigate('collection')}
            >
              Ver Toda la Colección
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Elena Couture</h2>
              <h3>Pasión por la Alta Costura</h3>
              <p>
                Desde hace más de una década, Elena Couture ha sido sinónimo de elegancia 
                y sofisticación en el mundo de la moda. Cada pieza es creada con dedicación 
                artesanal, utilizando las mejores telas y técnicas tradicionales de costura.
              </p>
              <p>
                Nuestro compromiso es ofrecer diseños únicos que celebren la feminidad y 
                la individualidad de cada mujer, creando momentos inolvidables a través 
                de la moda.
              </p>
              <button 
                className="btn btn-secondary"
                onClick={() => onNavigate('contact')}
              >
                Conoce Más Sobre Nosotros
              </button>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&h=700&fit=crop&crop=center&q=80"
                alt="Elena Couture Atelier"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>Nuestros Servicios</h2>
            <p>Experiencia completa de alta costura</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path>
                  <line x1="16" y1="8" x2="2" y2="22"></line>
                  <line x1="17.5" y1="15" x2="9" y2="15"></line>
                </svg>
              </div>
              <h3>Diseño Personalizado</h3>
              <p>Creamos piezas únicas adaptadas a tus medidas y gustos personales.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14,2 14,8 20,8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10,9 9,9 8,9"></polyline>
                </svg>
              </div>
              <h3>Consultoría de Estilo</h3>
              <p>Te asesoramos para encontrar el look perfecto para cada ocasión especial.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </div>
              <h3>Envío Premium</h3>
              <p>Entrega cuidadosa y segura de tus piezas directamente en tu hogar.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home