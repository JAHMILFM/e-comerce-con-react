import { useState, useMemo, useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import './css/Product.css'

const categoriasFijas = [
  { name: "Smartphones", icon: "📱" },
  { name: "Laptops", icon: "💻" },
  { name: "Tablets", icon: "📟" },
  { name: "Accesorios", icon: "🎧" },
  { name: "Audio", icon:"🎧"},
]

const PageProduct = () => {
  const [productos, setProductos] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [sortBy, setSortBy] = useState("name")
  const [currentPage, setCurrentPage] = useState(1)
  const [priceRange, setPriceRange] = useState({ min: 0, max: 3500 })
  const productsPerPage = 12

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const response = await axios.get("http://localhost:3001/Producto")
        setProductos(response.data)
      } catch (error) {
        console.error("Error al obtener productos:", error)
      }
    }

    obtenerProductos()
  }, [])

  const filteredProducts = useMemo(() => {
    const filtered = productos.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory
      const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max
      return matchesSearch && matchesCategory && matchesPrice
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low": return a.price - b.price
        case "price-high": return b.price - a.price
        case "rating": return b.rating - a.rating
        case "name":
        default: return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [productos, searchTerm, selectedCategory, sortBy, priceRange])

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const startIndex = (currentPage - 1) * productsPerPage
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage)

  return (
    <>
      <div className="titulo">
        <h1 className="titulo-title">Todos los Productos</h1>
        <p className="titulo-subtitle">Descubre nuestra amplia selección de productos tecnológicos</p>
      </div>

      <div className="filters">
        <div className="filters-grid">
          <div>
            <label>Buscar productos</label>
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label>Categoría</label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="select">
              <option value="Todos">Todas</option>
              {categoriasFijas.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.icon} {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Ordenar por</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="select">
              <option value="name">Nombre A-Z</option>
              <option value="price-low">Precio: Menor a Mayor</option>
              <option value="price-high">Precio: Mayor a Menor</option>
              <option value="rating">Mejor Valorados</option>
            </select>
          </div>
          <div>
            <label>Rango de precio: ${priceRange.min} - ${priceRange.max}</label>
            <div className="range-inputs">
              <input type="range" min="0" max="3500" value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: parseInt(e.target.value) })} />
              <input type="range" min="0" max="3500" value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })} />
            </div>
          </div>
        </div>

        <div className="results-count">
          Mostrando {currentProducts.length} de {filteredProducts.length} productos
        </div>
      </div>

      <div className="product-grid">
        {currentProducts.map((product) => (
          <Link to={`/productos/${product.id}`} key={product.id} className="product-card-link">
            <div className="product-card">
              <div className="product-image-container">
                <img src={product.image || "/placeholder.svg"} alt={product.name} className="product-image" />
                <div className="product-discount">-{product.discount}</div>
                <div className="favorite-icon">❤️</div>
                {!product.inStock && <div className="product-out">Agotado</div>}
              </div>
              <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <div className="stars">
                    {"★".repeat(Math.floor(product.rating))}
                    {"☆".repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span>{product.rating} ({product.reviews})</span>
                </div>
                <div className="product-price">
                  <span className="current-price">${product.price}</span>
                  <span className="original-price">${product.originalPrice}</span>
                </div>
                <button
                  className={`buy-buttonn ${!product.inStock ? 'disabled' : ''}`}
                  disabled={!product.inStock}
                  onClick={(e) => e.preventDefault()}
                >
                  {product.inStock ? "🛒 Agregar al Carrito" : "❌ Agotado"}
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="custom-pagination">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className={`page-btn nav-btn ${currentPage === 1 ? 'disabled' : ''}`}>
            ← Anterior
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`page-btn ${page === currentPage ? "active" : ""}`}>
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className={`page-btn nav-btn ${currentPage === totalPages ? 'disabled' : ''}`}
          >
            Siguiente →
          </button>
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div className="no-results">
          <div className="icon">🔍</div>
          <h3>No se encontraron productos</h3>
          <p>Intenta ajustar tus filtros o términos de búsqueda</p>
          <button onClick={() => {
            setSearchTerm("")
            setSelectedCategory("Todos")
            setPriceRange({ min: 0, max: 2500 })
            setCurrentPage(1)
          }} className="buy-button">Limpiar Filtros</button>
        </div>
      )}

      <br />
    </>
  )
}

export default PageProduct
