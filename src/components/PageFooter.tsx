import './css/Footer.css';
const PageFooter = () => {
  return (
    <footer className="footer-container">
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">🚚</div>
            <h3 className="feature-title">Envío Gratis</h3>
            <p className="feature-desc">En compras mayores a $50. Recibe tus productos en 24-48 horas.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🛡️</div>
            <h3 className="feature-title">2 Años de Garantía</h3>
            <p className="feature-desc">Cobertura completa en todos nuestros productos tecnológicos.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💬</div>
            <h3 className="feature-title">Soporte 24/7</h3>
            <p className="feature-desc">Atención al cliente siempre disponible para ayudarte.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💳</div>
            <h3 className="feature-title">Pago Seguro</h3>
            <p className="feature-desc">Múltiples métodos de pago con máxima seguridad.</p>
          </div>
        </div>
      </section>
       <section className="newsletter-section">
        <div className="newsletter-content">
          <h2 className="newsletter-title">¡No te pierdas nuestras ofertas!</h2>
          <p className="newsletter-text">Suscríbete a nuestro newsletter...</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Tu email" className="newsletter-input"/>
            <button className="newsletter-button">Suscribirse</button>
          </div>
        </div>
      </section>
    </footer>
  )
}
export default PageFooter
