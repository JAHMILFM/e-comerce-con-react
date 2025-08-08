import { useState } from 'react';
import { Link } from 'react-router-dom';
import data from '../data/db.json';
import './css/Main.css';

const PageMain = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const productos = data.Producto;
  const heroSlides = data.HeroSlides;
  const categories = data.Categories;

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">{heroSlides[currentSlide].title}</h1>
            <h2 className="hero-subtitle">{heroSlides[currentSlide].subtitle}</h2>
            <p className="hero-description">{heroSlides[currentSlide].description}</p>
            <div className="hero-price-info">
              <span className="hero-price">{heroSlides[currentSlide].price}</span>
              <span className="hero-discount-badge">{heroSlides[currentSlide].discount}</span>
            </div>
            <div className="hero-buttons">
              <Link to={`/productos/${heroSlides[currentSlide].id}`} className="button-primary button-hero-white">
              Ver Producto
            </Link>
                <Link to="/ofert" className="button-primary button-hero-white">Ver Ofertas</Link>
            </div>
          </div>
          <div>
            <img
              src={heroSlides[currentSlide].image || "/placeholder.svg"}
              alt={heroSlides[currentSlide].title}
              className="hero-image"
            />
          </div>
        </div>

        <div className="slide-indicators">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`slide-indicator-button ${currentSlide === index ? 'active' : ''}`}
            />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-common">
        <h2 className="section-title">Categorías Disponibles</h2>
        <br></br>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-icon" style={{ color: category.color }}>
                {category.icon}
              </div>
              <h3 className="category-name">{category.name}</h3>
              <p className="category-count">{category.count} productos</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-common">
        <h2 className="section-title">Productos Destacados</h2>
        <br></br>
        <div className="products-grid">
          {productos.slice(0, 6).map((product) => (
  <Link to={`/productos/${product.id}`} key={product.id} className="product-card-link">
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="product-image"
        />
        <div className="product-discount-badge">-{product.discount}</div>
        <div className="product-favorite-icon">❤️</div>
      </div>

      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>

        <div className="product-rating">
          <div className="stars">
            {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
          </div>
          <span className="rating-text">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="price-info">
          <span className="current-price">${product.price}</span>
          <span className="original-price">${product.originalPrice}</span>
        </div>

        <button className="button-primary add-to-cart-button">🛒 Agregar al Carrito</button>
      </div>
    </div>
  </Link>
))}

        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/Producto" className="button-primary view-all-products-button">
            Ver Todos los Productos
          </Link>
        </div>
      </section>
    </div>
  );
};
export default PageMain;
