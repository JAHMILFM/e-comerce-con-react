"use client"
import { useEffect } from "react";
import { useState } from "react"
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Tag,
  Truck,
  Shield,
  Gift,
  ArrowLeft,
  Check,
  X,} from "lucide-react"
import "./css/Carrito.css"
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

type Producto = {
  id: number;
  nombre: string;
  precio: number;
  precioOriginal?: number | null;
  cantidad: number;
  imagen: string;
  categoria?: string;
  disponible: number;
  descuento?: number;
};

const AppCarrito = () => {
  const [carrito, setCarrito] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [codigoCupon, setCodigoCupon] = useState("");
  const [cuponAplicado, setCuponAplicado] = useState<{ codigo: string; descuento: number } | null>(null);
  const [tipoEnvio, setTipoEnvio] = useState("standard");
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState<number | null>(null);

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const userId = usuario?.id;

  const cupones = {
    DESCUENTO10: 10,
    BIENVENIDO: 15,
    VERANO2024: 20,
  };

  const opcionesEnvio = {
    standard: { nombre: "Envío Estándar", precio: 0, tiempo: "3-5 días" },
    express: { nombre: "Envío Express", precio: 25, tiempo: "1-2 días" },
    premium: { nombre: "Envío Premium", precio: 45, tiempo: "Mismo día" },
  };

  useEffect(() => {
  const fetchCarrito = async () => {
    try {
      const res = await fetch(`http://localhost:3000/Carrito?userId=${userId}`);
      const data = await res.json();

      const adaptado = data.map((item: any) => ({
        id: item.id,
        nombre: item.name,
        precio: item.price,
        precioOriginal: item.originalPrice || null,
        cantidad: item.quantity,
        imagen: item.image,
        categoria: item.category || "General",
        disponible: item.stock || 10,
        descuento: item.discount || undefined,
      }));

      setCarrito(adaptado);
      setLoading(false);
    } catch (err) {
      console.error("Error cargando el carrito:", err);
      setLoading(false);
    }
  };

  if (userId) fetchCarrito();
}, [userId]);


  const actualizarCantidad = (id: number, delta: number) => {
    setCarrito((prev) =>
      prev.map((prod) => {
        if (prod.id === id) {
          const nuevaCantidad = Math.max(1, Math.min(prod.disponible, prod.cantidad + delta));
          return { ...prod, cantidad: nuevaCantidad };
        }
        return prod;
      }),
    );
  };

  const confirmarEliminacion = async (id: number) => {
  try {
    // Elimina del backend (json-server)
    await fetch(`http://localhost:3001/Carrito/${id}`, {
      method: "DELETE",
    });

    // Actualiza el estado local
    setCarrito((prev) => prev.filter((prod) => prod.id !== id));
    setMostrarConfirmacion(null);
  } catch (error) {
    console.error("Error eliminando producto del carrito:", error);
  }
};


  const aplicarCupon = () => {
    const descuento = cupones[codigoCupon.toUpperCase() as keyof typeof cupones];
    if (descuento) {
      setCuponAplicado({ codigo: codigoCupon.toUpperCase(), descuento });
      setCodigoCupon("");
    }
  };

  const removerCupon = () => setCuponAplicado(null);

  const subtotal = carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
  const descuentoCupon = cuponAplicado ? (subtotal * cuponAplicado.descuento) / 100 : 0;
  const costoEnvio = opcionesEnvio[tipoEnvio as keyof typeof opcionesEnvio].precio;
  const total = subtotal - descuentoCupon + costoEnvio;
  const ahorroTotal = carrito.reduce((ahorro, item) => {
    if (item.precioOriginal) {
      return ahorro + (item.precioOriginal - item.precio) * item.cantidad;
    }
    return ahorro;
  }, 0);

  if (loading) return <p className="loading">Cargando carrito...</p>;
  if (!userId) return <p className="error">Debes iniciar sesión para ver el carrito.</p>;

  return (
    <div className="container">
      <div className="wrapper">
        {/* Header */}
        <div className="header">
          <button className="backButton">
            <ArrowLeft size={20} />
            Seguir Comprando
          </button>
          <h1 className="tituloo">
            <ShoppingBag size={28} />
            Carrito de Compras ({carrito.length} productos)
          </h1>
        </div>
        <br></br>
        {carrito.length === 0 ? (
          <div className="emptyCart">
            <div className="emptyIcon">
              <ShoppingBag size={64} />
            </div>
            <h2 className="emptyTitle">Tu carrito está vacío</h2>
            <p className="emptyDescription">¡Agrega algunos productos increíbles para comenzar!</p>
            <button className="shopButton">Explorar Productos</button>
          </div>
        ) : (
          <div className="cartContent">
            {/* Productos */}
            <div className="productsSection">
              <div className="sectionHeader">
                <h2 className="sectionTitle">Productos en tu carrito</h2>
                {ahorroTotal > 0 && (
                  <div className="savingsIndicator">
                    <Gift size={16} />
                    Ahorras S/ {ahorroTotal.toFixed(2)}
                  </div>
                )}
              </div>

              <div className="productsList">
                {carrito.map((producto) => (
                  <div key={producto.id} className="productCard">
                    <div className="productImage">
                      <img src={producto.imagen || "/placeholder.svg"} alt={producto.nombre} className="image" />
                      {producto.descuento && <div className="discountBadge">-{producto.descuento}%</div>}
                    </div>

                    <div className="productInfo">
                      <div className="productHeader">
                        <h3 className="productName">{producto.nombre}</h3>
                        <div className="productActions">
                          <button className="actionButtonn" onClick={() => confirmarEliminacion(producto.id)}>🗑️
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                     

                      <div className="priceSection">
                        <span className="currentPricee">S/ {producto.precio.toFixed(2)}</span>
                        {producto.precioOriginal && (
                          <span className="PriceOriginal">S/ {producto.precioOriginal.toFixed(2)}</span>
                        )}
                      </div>

                      <div className="quantitySection">
                        <div className="quantityControls">
                          <button
                            className="quantityButton"
                            onClick={() => actualizarCantidad(producto.id, -1)}
                            disabled={producto.cantidad <= 1}
                            
                          ><h2>-</h2>
                             <Minus size={16} color="#fc6a26" />
                          </button>
                          <span className="quantity">{producto.cantidad}</span>
                          <button
                            className="quantityButton"
                            onClick={() => actualizarCantidad(producto.id, 1)}
                            disabled={producto.cantidad >= producto.disponible}
                          ><h2>+</h2>
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="subtotalPrice">
                        Subtotal: S/ {(producto.precio * producto.cantidad).toFixed(2)}
                      </div>
                    </div>

                    {/* Modal de confirmación */}
                    {mostrarConfirmacion === producto.id && (
                      <div className="confirmationOverlay">
                        <div className="confirmationModal">
                          <h3 className="confirmationTitle">¿Eliminar producto?</h3>
                          <p className="confirmationText">
                            ¿Estás seguro de que quieres eliminar "{producto.nombre}" del carrito?
                          </p>
                          <div className="confirmationButtons">
                            <button className="cancelButton" onClick={() => setMostrarConfirmacion(null)}>
                              <X size={16} />
                              Cancelar
                            </button>
                            <button className="confirmButton" onClick={() => confirmarEliminacion(producto.id)}>
                              <Check size={16} />
                              Eliminar
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Resumen */}
            <div className="summarySection">
              <div className="summaryCard">
                <h2 className="summaryTitle">Resumen del Pedido</h2>

                {/* Cupón de descuento */}
                <div className="couponSection">
                  <h3 className="couponTitle">
                    <Tag size={18} />
                    Código de Descuento
                  </h3>
                  {!cuponAplicado ? (
                    <div className="couponInput">
                      <input
                        type="text"
                        placeholder="Ingresa tu código"
                        value={codigoCupon}
                        onChange={(e) => setCodigoCupon(e.target.value)}
                        className="input"
                      />
                      <button className="applyButton" onClick={aplicarCupon}>
                        Aplicar
                      </button>
                    </div>
                  ) : (
                    <div className="appliedCoupon">
                      <div className="couponInfo">
                        <Check size={16} />
                        <span>
                          {cuponAplicado.codigo} (-{cuponAplicado.descuento}%)
                        </span>
                      </div>
                      <button className="removeCoupon" onClick={removerCupon}>
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Opciones de envío */}
                <div className="shippingSection">
                  <h3 className="shippingTitle">
                    <Truck size={18} />
                    Opciones de Envío
                  </h3>
                  <div className="shippingOptions">
                    {Object.entries(opcionesEnvio).map(([key, option]) => (
                      <label key={key} className="shippingOption">
                        <input
                          type="radio"
                          name="shipping"
                          value={key}
                          checked={tipoEnvio === key}
                          onChange={(e) => setTipoEnvio(e.target.value)}
                          className="radio"
                        />
                        <div className="shippingDetails">
                          <div className="shippingName">{option.nombre}</div>
                          <div className="shippingTime">{option.tiempo}</div>
                        </div>
                        <div className="shippingPrice">
                          {option.precio === 0 ? "Gratis" : `S/ ${option.precio.toFixed(2)}`}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Desglose de precios */}
                <div className="priceBreakdown">
                  <div className="priceRow">
                    <span>Subtotal ({carrito.length} productos)</span>
                    <span>S/ {subtotal.toFixed(2)}</span>
                  </div>
                  {cuponAplicado && (
                    <div className="priceRow">
                      <span className="discountText">Descuento ({cuponAplicado.codigo})</span>
                      <span className="discountAmount">-S/ {descuentoCupon.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="priceRow">
                    <span>Envío</span>
                    <span>{costoEnvio === 0 ? "Gratis" : `S/ ${costoEnvio.toFixed(2)}`}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="totalRow">
                    <span>Total</span>
                    <span>S/ {total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Garantías */}
                <div className="guarantees">
                  <div className="guarantee">
                    <Shield size={16} />
                    <span>Compra 100% segura</span>
                  </div>
                  <div className="guarantee">
                    <Truck size={16} />
                    <span>Envío con seguimiento</span>
                  </div>
                  <div className="guarantee">
                    <Gift size={16} />
                    <span>Devoluciones gratuitas</span>
                  </div>
                </div>

                <PayPalScriptProvider options={{
                     clientId:"ASx22L8g0sBA3T3YoM8RaJ1QuRFjo8D0SyfHmxsdFvE5Ed571bIcW0CQ7ctXjhO1ozNqr69Tad8CRyj0",
                    currency: "USD",
                    disableFunding: "card,credit"
                  }}>
                    <PayPalButtons
                      style={{ layout: "horizontal", color: "blue", label: "checkout" }}
                      createOrder={(_, actions) => {
                        return actions.order.create({
                          intent: "CAPTURE",
                          purchase_units: [
                            {
                              amount: {
                                currency_code: "USD",
                                value: (total / 3.7).toFixed(2), // conversión de soles a dólares
                              },
                            },
                          ],
                        });
                      }}
                      onApprove={async (_, actions) => {
                        if (!actions?.order) return;

                        const details = await actions.order.capture();

                        alert(`Pago completado por ${details.payer?.name?.given_name ?? "el usuario"}`);

                        // Aquí va tu bloque try-catch para eliminar el carrito
                        try {
                          await Promise.all(
                            carrito.map((producto) =>
                              fetch(`http://localhost:3001/Carrito/${producto.id}`, {
                                method: "DELETE",
                              })
                            )
                          );

                          setCarrito([]); // Vaciar carrito en el estado local
                          alert("Carrito vaciado exitosamente tras el pago.");
                        } catch (error) {
                          console.error("Error al vaciar el carrito:", error);
                          alert("Ocurrió un error al vaciar el carrito.");
                        }
                      }}
                    />
                  </PayPalScriptProvider>

                <div className="paymentMethods">
                  <span className="paymentText">Métodos de pago aceptados:</span>
                  <div className="paymentIcons">
                    <div className="paymentIcon">💳</div>
                    <div className="paymentIcon">🏦</div>
                    <div className="paymentIcon">📱</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        )}
      </div>  
    </div>
  )
}

export default AppCarrito