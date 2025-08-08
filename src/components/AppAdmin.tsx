import React, { useEffect, useState } from 'react';

type Producto = {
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
  specifications: {
    [key: string]: string;
  };
  sizes: string[];
  colors: string[];
  brand: string;
  location: string;
  timeLeft: string;
  isFlashSale: boolean;
  isFeatured: boolean;
};

const AppAdmin = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nuevoProducto, setNuevoProducto] = useState<Producto>({
    id: '',
    name: '',
    price: 0,
    originalPrice: 0,
    image: '',
    images: [],
    rating: 0,
    reviews: 0,
    category: '',
    badge: '',
    discount: '',
    inStock: true,
    stockCount: 0,
    description: '',
    features: [],
    specifications: {
      "Dimensiones": "",
      "Peso": "",
      "Batería": "",
      "Conectividad": "",
      "Colores Disponibles": ""
    },
    sizes: [],
    colors: [],
    brand: '',
    location: '',
    timeLeft: '',
    isFlashSale: false,
    isFeatured: false,
  });

  useEffect(() => {
    fetch("http://localhost:3001/Producto")
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(error => console.error("Error cargando productos:", error));
  }, []);

  const handleAgregarProducto = () => {
    setMostrarFormulario(!mostrarFormulario);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;


    if (type === "checkbox") {
      setNuevoProducto({ ...nuevoProducto, [name]: checked });
    } else if (["price", "originalPrice", "rating", "reviews", "stockCount"].includes(name)) {
      setNuevoProducto({ ...nuevoProducto, [name]: Number(value) });
    } else if (["images", "features", "sizes", "colors"].includes(name)) {
      setNuevoProducto({ ...nuevoProducto, [name]: value.split(",").map(item => item.trim()) });
    } else {
      setNuevoProducto({ ...nuevoProducto, [name]: value });
    }
  };

  const handleSpecificationChange = (key: string, value: string) => {
    setNuevoProducto({
      ...nuevoProducto,
      specifications: { ...nuevoProducto.specifications, [key]: value },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3001/Producto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoProducto),
    });

    if (res.ok) {
      const nuevo = await res.json();
      setProductos([...productos, nuevo]);
      setMostrarFormulario(false);
    } else {
      alert("Error al agregar el producto");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Administrador de Productos</h2>
      <button className="btn btn-primary mb-3" onClick={handleAgregarProducto}>
        ➕ Agregar Producto
      </button>

      {mostrarFormulario && (
        <form onSubmit={handleSubmit} className="border p-4 rounded bg-light mb-4">
          <h4>Nuevo Producto</h4>
          <div className="row">
            {[
              "id", "name", "price", "originalPrice", "category",
              "discount", "badge", "brand", "stockCount", "rating",
              "reviews", "location", "timeLeft"
            ].map((field, i) => (
              <div className="col-md-6 mb-3" key={i}>
                <label className="form-label text-capitalize">{field}</label>
                <input
                  type={["price", "originalPrice", "stockCount", "rating", "reviews"].includes(field) ? "number" : "text"}
                  className="form-control"
                  name={field}
                  value={(nuevoProducto as any)[field]}
                  onChange={handleChange}
                  required={["id", "name", "price"].includes(field)}
                />
              </div>
            ))}

            <div className="col-md-6 mb-3">
              <label className="form-label">Imagen Principal (URL)</label>
              <input
                type="text"
                className="form-control"
                name="image"
                value={nuevoProducto.image}
                onChange={handleChange}
              />
            </div>

            {[
              { label: "Imágenes (URLs separadas por coma)", name: "images" },
              { label: "Características (features)", name: "features" },
              { label: "Tamaños (sizes)", name: "sizes" },
              { label: "Colores (colors)", name: "colors" }
            ].map(({ label, name }, i) => (
              <div className="col-md-6 mb-3" key={i}>
                <label className="form-label">{label}</label>
                <input
                  type="text"
                  className="form-control"
                  name={name}
                  onChange={handleChange}
                />
              </div>
            ))}

            <div className="col-12 mb-3">
              <label className="form-label">Descripción</label>
              <textarea
                className="form-control"
                name="description"
                value={nuevoProducto.description}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">Especificaciones</label>
              {Object.keys(nuevoProducto.specifications).map((key, i) => (
                <div className="mb-2" key={i}>
                  <label className="form-label">{key}</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nuevoProducto.specifications[key]}
                    onChange={(e) => handleSpecificationChange(key, e.target.value)}
                  />
                </div>
              ))}
            </div>

            {[
              { label: "En Stock", name: "inStock" },
              { label: "Flash Sale", name: "isFlashSale" },
              { label: "Destacado", name: "isFeatured" }
            ].map(({ label, name }, i) => (
              <div className="form-check col-md-4 mb-3" key={i}>
                <input
                  type="checkbox"
                  className="form-check-input"
                  name={name}
                  checked={(nuevoProducto as any)[name]}
                  onChange={handleChange}
                />
                <label className="form-check-label">{label}</label>
              </div>
            ))}
          </div>
          <button type="submit" className="btn btn-success">Guardar Producto</button>
        </form>
      )}

      <table className="table table-bordered table-hover table-sm">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Original</th>
            <th>Descuento</th>
            <th>Rating</th>
            <th>Reviews</th>
            <th>Stock</th>
            <th>En stock</th>
            <th>Categoría</th>
            <th>Marca</th>
            <th>Destacado</th>
            <th>Flash Sale</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.id}</td>
              <td>{producto.name}</td>
              <td>${producto.price}</td>
              <td>${producto.originalPrice}</td>
              <td>{producto.discount}</td>
              <td>{producto.rating}</td>
              <td>{producto.reviews}</td>
              <td>{producto.stockCount}</td>
              <td>{producto.inStock ? "Sí" : "No"}</td>
              <td>{producto.category}</td>
              <td>{producto.brand}</td>
              <td>{producto.isFeatured ? "Sí" : "No"}</td>
              <td>{producto.isFlashSale ? "Sí" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppAdmin;
