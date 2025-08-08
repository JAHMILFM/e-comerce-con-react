import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import data from "../data/db.json";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import "../components/css/Producto.css";
import { Link } from 'react-router-dom';

import {

  Share2,
  Star,
  Plus,
  Minus,
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
  Award,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Check,
} from "lucide-react";

//define la estructura
interface Producto {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  category: string;
  badge: string;
  discount: string;
  inStock: boolean;
  stockCount: number;
  description: string;
  features: string[];
  specifications: { [key: string]: string | undefined };
  sizes: string[];
  colors: string[];
  brand: string;
  location: string;
  timeLeft: string;
  isFlashSale: boolean;
  isFeatured: boolean;
}

// muestra la informacion de un producto especifico con el id
const AppProducto = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Producto | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [_, setShowZoom] = useState(false);

  useEffect(() => {
    const encontrado = data.Producto.find((p) => p.id === id);
    if (encontrado) {
      setProduct(encontrado);
      setSelectedSize(encontrado.sizes?.[0] || "");
      setSelectedColor(encontrado.colors?.[0] || "");
    }
  }, [id]);
  //para cambiar de imagen
  const handleImageChange = (direction: "prev" | "next") => {
    if (!product) return;
    setSelectedImage((prev) => {
      const total = product.images.length;
      return direction === "prev"
        ? (prev - 1 + total) % total
        : (prev + 1) % total;
    });
  };
  //verifica que el producto exista 
  const handleAddToCart = async () => {
  if (!product) return;

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const userId = usuario?.id;

  if (!userId) {
    alert("Primero debes iniciar sesión para añadir productos al carrito");
    return;
  }

  const productoId = `${product.id}-${userId}`;
  const itemCarrito = {
    id: productoId, // ID único
    productId: product.id,
    userId,
    name: product.name,
    price: product.price,
    quantity,
    image: product.image
  };

  try {
    const res = await fetch(`http://localhost:3001/Carrito?id=${productoId}`);
    const dataExistente = await res.json();

    if (dataExistente.length > 0) {
      const existente = dataExistente[0];
      await fetch(`http://localhost:3001/Carrito/${existente.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: existente.quantity + quantity })
      });
    } else {
      await fetch(`http://localhost:3001/Carrito`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemCarrito)
      });
    }

    alert("Producto añadido al carrito");
  } catch (error) {
    console.error("Error al agregar al carrito:", error);
    alert("Error al guardar en el carrito");
  }
};
  //cantidad de comprar
  const handleQuantityChange = (change: number) => {
    setQuantity((prev) => Math.max(1, prev + change));
  };
  //Estrellas
  const renderStars = (rating: number, size = 16) => {
    return (
      <span>
        {Array.from({ length: 5 }, (_, i) =>
          i < Math.round(rating) ? (
            <Star key={i} size={size} fill="#facc15" stroke="#facc15" />
          ) : (
            <Star key={i} size={size} stroke="#d1d5db" />
          )
        )}
      </span>
    );
  };

  if (!product) return <div className="loading">Cargando producto...</div>;

  return (
    <div className="container">
      <div className="wrapper">
        <div className="productSection">
          <div className="imageSection">
            <div className="mainImageContainer">
              <img
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                className="mainImage"
                onClick={() => setShowZoom(true)}
              />
              <button className="zoomButton" onClick={() => setShowZoom(true)}>
                <ZoomIn size={20} />
              </button>
              <button className="imageNavButton prevButton" onClick={() => handleImageChange("prev")}> <ChevronLeft size={20} /><h2>←</h2> </button>
              <button className="imageNavButton nextButton" onClick={() => handleImageChange("next")}> <ChevronRight size={20} /><h2>→</h2> </button>
            </div>
            <div className="thumbnailContainer">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} ${index + 1}`}
                  className={`thumbnail ${selectedImage === index ? "activeThumbnail" : ""}`}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          </div>

          <div className="productInfo">
            <div className="productHeader">
              <span className="brand">{product.brand}</span>
              <div className="actionButtons">
                <button className="actionButton ">
                  <Share2 size={20} />
                  <Link to={`/main`} className="actionButton actionButtonbutton"><h2>←</h2></Link>
                </button>
              </div>
            </div>

            <h1 className="productTitle">{product.name}</h1>

            <div className="ratingSection">
              <div className="stars">{renderStars(product.rating)}</div>
              <span className="ratingText">{product.rating} ({product.reviews} reseñas)</span>
            </div>

            <div className="priceSection">
              <span className="currentPrice">${product.price}</span>
              <span className="originalPrice">${product.originalPrice}</span>
              <span className="discount">-{product.discount}</span>
            </div>

            <div className="stockInfo">
              {product.inStock ? (
                <div className="inStock"><Check size={16} /> En stock ({product.stockCount} disponibles)</div>
              ) : (
                <div className="outOfStock">Agotado</div>
              )}
            </div>

            <div className="optionsSection">
              <div className="optionGroup">
                <label className="optionLabel">Talla:</label>
                <div className="sizeOptions">
                  {product.sizes.map((size) => (
                    <button key={size} className={`sizeButton ${selectedSize === size ? "selectedOption" : ""}`} onClick={() => setSelectedSize(size)}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="optionGroup">
                <label className="optionLabel">Color:</label>
                <div className="colorOptions">
                  {product.colors.map((color) => (
                    <button key={color} className={`colorButton ${selectedColor === color ? "selectedOption" : ""}`} onClick={() => setSelectedColor(color)}>
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="optionGroup">
                <label className="optionLabel">Cantidad:</label>
                <div className="quantitySelector">
                  <button className="quantityButton" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>-<Minus size={16} /></button>
                  <span className="quantityDisplay">{quantity}</span>
                  <button className="quantityButton" onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stockCount}>+<Plus size={16} /></button>
                </div>
              </div>
            </div>

            <div className="purchaseSection">
             <button className="addToCartButton" onClick={handleAddToCart}>
            <ShoppingCart size={20} /> Añadir al Carrito
            </button>
             <button className="addToCartButton" >
                
                <PayPalScriptProvider
                options={{
                    
                    clientId: "ASx22L8g0sBA3T3YoM8RaJ1QuRFjo8D0SyfHmxsdFvE5Ed571bIcW0CQ7ctXjhO1ozNqr69Tad8CRyj0",
                    currency: "EUR",
                    disableFunding: "card,credit",
                }}
                >
                <PayPalButtons
                
                    createOrder={(_, actions) => {
                    return actions.order.create({
                        intent: "CAPTURE",
                        purchase_units: [
                        {
                            description: product.name,
                            amount: {
                            currency_code: "EUR",
                            value: (product.price * quantity).toFixed(2),
                            },
                        },
                        ],
                    });
                    }}
                    onApprove={async (_, actions) => {
                    if (!actions?.order) return;
                    const details = await actions.order.capture();
                    alert(`¡Pago completado por ${details.payer?.name?.given_name ?? "el usuario"}!`);
                    }}
                    onCancel={() => alert("Pago cancelado")}
                    onError={(err) => {
                    console.error("Error con PayPal:", err);
                    alert("Ocurrió un error con el pago");
                    }}
                />
                </PayPalScriptProvider>
                </button>
            </div>
            <div className="benefitsSection">
              <div className="benefit"><Truck size={20} color="#10b981" /><span>Envío gratis en pedidos +€50</span></div>
              <div className="benefit"><RotateCcw size={20} color="#3b82f6" /><span>Devoluciones gratuitas 30 días</span></div>
              <div className="benefit"><Shield size={20} color="#f59e0b" /><span>Garantía de 2 años</span></div>
              <div className="benefit"><Award size={20} color="#8b5cf6" /><span>Producto auténtico garantizado</span></div>
            </div>
          </div>
        </div>

        {/* Sección de tabs */}
        <div className="tabsSection">
          <div className="tabsHeader">
            {[{ id: "description", label: "Descripción" }, { id: "specifications", label: "Especificaciones" }, { id: "reviews", label: `Reseñas (${product.reviews})` }].map((tab) => (
              <button key={tab.id} className={`tabButton ${activeTab === tab.id ? "activeTab" : ""}`} onClick={() => setActiveTab(tab.id)}>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="tabContent">
            {activeTab === "description" && (
              <div className="descriptionTab">
                <p className="description">{product.description}</p>
                <h3 className="featuresTitle">Características principales:</h3>
                <ul className="featuresList">
                  {product.features.map((feature, index) => (
                    <li key={index} className="featureItem"><Check size={16} color="#10b981" />{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="specificationsTab">
                <table className="specificationsTable">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key} className="specRow">
                        <td className="specKey">{key}</td>
                        <td className="specValue">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
      <br></br>
    </div>
  );
};

export default AppProducto;
