import { useState } from 'react'
import './SizeGuide.css'

const SizeGuide = () => {
  const [expandedFaq, setExpandedFaq] = useState(null)

  const sizeCharts = {
    vestidos: {
      title: "Guía de Talles - Vestidos",
      headers: ["Talle", "Busto (cm)", "Cintura (cm)", "Cadera (cm)", "Largo (cm)"],
      rows: [
        ["XS", "80-84", "60-64", "86-90", "Variable"],
        ["S", "84-88", "64-68", "90-94", "Variable"],
        ["M", "88-92", "68-72", "94-98", "Variable"],
        ["L", "92-96", "72-76", "98-102", "Variable"],
        ["XL", "96-100", "76-80", "102-106", "Variable"]
      ]
    },
    tops: {
      title: "Guía de Talles - Tops",
      headers: ["Talle", "Busto (cm)", "Cintura (cm)", "Largo (cm)"],
      rows: [
        ["XS", "80-84", "60-64", "50-55"],
        ["S", "84-88", "64-68", "52-57"],
        ["M", "88-92", "68-72", "54-59"],
        ["L", "92-96", "72-76", "56-61"],
        ["XL", "96-100", "76-80", "58-63"]
      ]
    },
    faldas: {
      title: "Guía de Talles - Faldas",
      headers: ["Talle", "Cintura (cm)", "Cadera (cm)", "Largo (cm)"],
      rows: [
        ["XS", "60-64", "86-90", "Variable"],
        ["S", "64-68", "90-94", "Variable"],
        ["M", "68-72", "94-98", "Variable"],
        ["L", "72-76", "98-102", "Variable"],
        ["XL", "76-80", "102-106", "Variable"]
      ]
    }
  }

  const measurementTips = [
    {
      title: "Busto",
      description: "Mide alrededor de la parte más completa del busto, manteniendo la cinta métrica paralela al suelo.",
      icon: "📏"
    },
    {
      title: "Cintura",
      description: "Mide en la parte más estrecha de la cintura, generalmente justo encima del ombligo.",
      icon: "📐"
    },
    {
      title: "Cadera",
      description: "Mide alrededor de la parte más completa de las caderas, aproximadamente 20 cm debajo de la cintura.",
      icon: "📊"
    },
    {
      title: "Largo",
      description: "Para vestidos, mide desde el hombro hasta el largo deseado. Para faldas, desde la cintura.",
      icon: "📋"
    }
  ]

  const faqItems = [
    {
      question: "¿Qué hago si estoy entre dos talles?",
      answer: "Te recomendamos elegir el talle mayor para mayor comodidad. Recuerda que nuestras piezas pueden ajustarse en nuestro atelier."
    },
    {
      question: "¿Ofrecen ajustes personalizados?",
      answer: "Sí, ofrecemos servicio de ajuste personalizado en nuestro atelier. Este servicio tiene un costo adicional que varía según la complejidad del ajuste."
    },
    {
      question: "¿Cómo debo medir correctamente?",
      answer: "Utiliza una cinta métrica flexible y mide sobre ropa interior ajustada o directamente sobre la piel. Mantén la cinta firme pero no apretada."
    },
    {
      question: "¿Los talles pueden variar entre diseños?",
      answer: "Sí, algunos diseños pueden tener variaciones menores debido a su corte específico. Siempre consulta la tabla de talles de cada producto."
    },
    {
      question: "¿Puedo cambiar una prenda si no me queda bien?",
      answer: "Sí, aceptamos cambios dentro de los 15 días posteriores a la compra, siempre que la prenda esté en perfectas condiciones y con etiquetas."
    },
    {
      question: "¿Ofrecen consultoría de tallas?",
      answer: "Absolutamente. Puedes agendar una cita en nuestro showroom para una consultoría personalizada y prueba de prendas."
    }
  ]

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  return (
    <div className="size-guide">
      <div className="size-guide-header">
        <div className="container">
          <h1>Guía de Talles & Consultas</h1>
          <p>Encuentra tu talle perfecto y resuelve todas tus dudas sobre nuestras piezas</p>
        </div>
      </div>

      <div className="size-guide-content">
        <div className="container">
          {/* Size Charts Section */}
          <section className="size-charts-section">
            <h2>Tablas de Talles</h2>
            <p className="section-intro">
              Nuestras piezas están confeccionadas con medidas estándar. Para garantizar el ajuste perfecto, 
              te recomendamos seguir nuestra guía de medición y consultar nuestras tablas específicas por categoría.
            </p>

            <div className="size-charts">
              {Object.entries(sizeCharts).map(([key, chart]) => (
                <div key={key} className="size-chart">
                  <h3>{chart.title}</h3>
                  <div className="table-container">
                    <table className="size-table">
                      <thead>
                        <tr>
                          {chart.headers.map((header, index) => (
                            <th key={index}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {chart.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex} className={cellIndex === 0 ? 'size-cell' : ''}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Measurement Tips Section */}
          <section className="measurement-section">
            <h2>Cómo Medir Correctamente</h2>
            <div className="measurement-tips">
              {measurementTips.map((tip, index) => (
                <div key={index} className="tip-card">
                  <div className="tip-icon">{tip.icon}</div>
                  <div className="tip-content">
                    <h3>{tip.title}</h3>
                    <p>{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="measurement-visual">
              <div className="visual-content">
                <img 
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=500&fit=crop&crop=center&q=80"
                  alt="Guía visual de medidas"
                />
                <div className="visual-tips">
                  <h3>Consejos Importantes</h3>
                  <ul>
                    <li>Utiliza una cinta métrica flexible</li>
                    <li>Mide sobre ropa interior ajustada</li>
                    <li>Mantén la cinta firme pero no apretada</li>
                    <li>Pide ayuda para medidas más precisas</li>
                    <li>Toma las medidas en posición relajada</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="faq-section">
            <h2>Preguntas Frecuentes</h2>
            <div className="faq-list">
              {faqItems.map((faq, index) => (
                <div key={index} className="faq-item">
                  <button 
                    className={`faq-question ${expandedFaq === index ? 'expanded' : ''}`}
                    onClick={() => toggleFaq(index)}
                  >
                    <span>{faq.question}</span>
                    <svg 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      className="faq-icon"
                    >
                      <polyline points="6,9 12,15 18,9"></polyline>
                    </svg>
                  </button>
                  <div className={`faq-answer ${expandedFaq === index ? 'expanded' : ''}`}>
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section className="contact-section">
            <div className="contact-card">
              <h2>¿Necesitas Ayuda Personalizada?</h2>
              <p>
                Nuestro equipo está aquí para ayudarte a encontrar el talle perfecto. 
                Agenda una cita en nuestro showroom o contáctanos para una consultoría personalizada.
              </p>
              <div className="contact-options">
                <div className="contact-option">
                  <div className="contact-icon">📞</div>
                  <div>
                    <h3>Teléfono</h3>
                    <p>+54 11 XXXX-XXXX</p>
                  </div>
                </div>
                <div className="contact-option">
                  <div className="contact-icon">📧</div>
                  <div>
                    <h3>Email</h3>
                    <p>info@elenacouture.com</p>
                  </div>
                </div>
                <div className="contact-option">
                  <div className="contact-icon">📍</div>
                  <div>
                    <h3>Showroom</h3>
                    <p>Buenos Aires, Argentina<br />Con cita previa</p>
                  </div>
                </div>
              </div>
              <button className="btn btn-primary">Agendar Consultoría</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default SizeGuide