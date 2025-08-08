import { useState } from "react";
import {
  Search, Filter, Tag, Clock, Star, Heart, ShoppingCart, MapPin, Zap,
  Gift, Smartphone, Laptop, Hand, Tablet, Headphones,
} from "lucide-react";
import './css/Ofert.css';
import data from '../data/db.json';
import { useNavigate } from "react-router-dom";

const offers = data.Producto;

const PageOfert = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const navigate = useNavigate();

  const categories = [
    { id: "all", name: "Todas", icon: Tag },
    { id: "Smartphones", name: "Smartphones", icon: Smartphone },
    { id: "Laptops", name: "Laptops", icon: Laptop },
    { id: "Audio", name: "Audio", icon: Headphones },
    { id: "Gaming", name: "Gaming", icon: Zap },
    { id: "Tablets", name: "Tablets", icon: Tablet },
    { id: "Accesorios", name: "Accesorios", icon: Hand },
  ];

  const toggleFavorite = (offerId: string) => {
    setFavorites((prev) =>
      prev.includes(offerId)
        ? prev.filter((id) => id !== offerId)
        : [...prev, offerId]
    );
  };

  const filteredOffers = offers.filter((offer) => {
    const matchesSearch =
      offer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (offer.description && offer.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory =
      selectedCategory === "all" || offer.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredOffers = offers.filter((offer) => offer.isFeatured);
  const flashSales = offers.filter((offer) => offer.isFlashSale);

  return (
    <div className="container">
      <div className="wrapper">
        <div className="search-section">
          <h1 className="main-title">🔥 Ofertas Increíbles</h1>
          <p className="subtitle">Descubre las mejores ofertas y descuentos exclusivos</p>

          <div className="search-container">
            <div className="search-box">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Buscar ofertas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="filter-button">
              <Filter size={20} />
              Filtros
            </button>
          </div>
        </div>

        <div className="categories-section">
          <div className="categories-container">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`category-button ${selectedCategory === category.id ? "active" : ""}`}
              >
                <category.icon size={20} />
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-header">
            <div className="section-title-container">
              <Gift size={24} color="#10b981" />
              <h2 className="section-title">🎁 Todas las Ofertas</h2>
            </div>
            <span className="results-count">{filteredOffers.length} ofertas encontradas</span>
          </div>
          <div className="offers-grid">
            {filteredOffers.map((offer) => (
              <div
                key={offer.id}
                className="offer-card"
                onClick={() => navigate(`/productos/${offer.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="offer-image-container">
                  <img src={offer.image || "/placeholder.svg"} alt={offer.name} className="offer-image" />
                  <div className="offer-discount-badge">-{offer.discount}</div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(offer.id);
                    }}
                    className={`offer-favorite-button ${favorites.includes(offer.id) ? "active" : ""}`}
                  >
                    <Heart size={16} />
                  </button>
                </div>
                <div className="offer-content">
                  <h3 className="offer-title">{offer.name}</h3>
                  <p className="offer-description">{offer.description}</p>
                  <div className="offer-meta">
                    <div className="offer-rating">
                      <Star size={12} fill="#f59e0b" color="#f59e0b" />
                      <span>{offer.rating}</span>
                    </div>
                    <div className="offer-location">
                      <MapPin size={12} />
                      {offer.location}
                    </div>
                    <div className="offer-time">
                      <Clock size={12} />
                      {offer.timeLeft}
                    </div>
                  </div>
                  <div className="offer-prices">
                    <span className="offer-current-price">€{offer.price}</span>
                    <span className="offer-original-price">€{offer.originalPrice}</span>
                  </div>
                  <button
                    className="offer-buy-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/productos/${offer.id}`);
                    }}
                  >
                    <ShoppingCart size={16} />
                    Comprar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {flashSales.length > 0 && (
          <div className="section">
            <div className="section-header">
              <div className="section-title-container">
                <Zap size={24} color="#f59e0b" />
                <h2 className="section-title">⚡ Ofertas Flash</h2>
              </div>
              <span className="section-subtitle">¡Por tiempo limitado!</span>
            </div>
            <div className="flash-sales-grid">
              {flashSales.map((offer) => (
                <div
                  key={offer.id}
                  className="flash-sale-card"
                  onClick={() => navigate(`/productos/${offer.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="flash-sale-badge">
                    <Zap size={16} />
                    FLASH
                  </div>
                  <img src={offer.image} alt={offer.name} className="flash-sale-image" />
                  <div className="flash-sale-content">
                    <h3 className="flash-sale-title">{offer.name}</h3>
                    <div className="flash-sale-prices">
                      <span className="flash-sale-price">€{offer.price}</span>
                      <span className="flash-sale-original-price">€{offer.originalPrice}</span>
                    </div>
                    <div className="flash-sale-time">
                      <Clock size={14} />
                      {offer.timeLeft}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="section">
          <div className="section-header">
            <div className="section-title-container">
              <Star size={24} color="#f59e0b" />
              <h2 className="section-title">⭐ Ofertas Destacadas</h2>
            </div>
          </div>
          <div className="featured-grid">
            {featuredOffers.slice(0, 3).map((offer) => (
              <div
                key={offer.id}
                className="featured-card"
                onClick={() => navigate(`/productos/${offer.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="featured-image-container">
                  <img src={offer.image} alt={offer.name} className="featured-image" />
                  <div className="discount-badge">-{offer.discount}</div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(offer.id);
                    }}
                    className={`favorite-button ${favorites.includes(offer.id) ? "active" : ""}`}
                  >
                    <Heart size={18} />
                  </button>
                </div>
                <div className="featured-content">
                  <h3 className="featured-title">{offer.name}</h3>
                  <p className="featured-description">{offer.description}</p>
                  <div className="featured-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < Math.floor(offer.rating) ? "#f59e0b" : "none"}
                          color="#f59e0b"
                        />
                      ))}
                    </div>
                    <span className="rating-text">
                      {offer.rating} ({offer.reviews} reseñas)
                    </span>
                  </div>
                  <div className="featured-location">
                    <MapPin size={14} />
                    {offer.location}
                  </div>
                  <div className="featured-prices">
                    <span className="current-price">€{offer.price}</span>
                    <span className="original-price">€{offer.originalPrice}</span>
                  </div>
                  <button
                    className="buy-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/productos/${offer.id}`);
                    }}
                  >
                    <ShoppingCart size={18} />
                    Comprar Ahora
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageOfert;
