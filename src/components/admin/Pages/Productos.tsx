// ===============================
// Productos.tsx
// ===============================

import {
  Package,
  Boxes,
  TrendingUp,
  AlertTriangle,
  Search,
  Plus,
  MoreHorizontal,
  ArrowUpRight,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import "../CSS/admin.css";

const Productos = () => {

  const productos = [
    {
      id: 1,
      nombre: "Laptop Gamer",
      categoria: "Tecnología",
      precio: "S/. 3,500",
      stock: 10,
      estado: "Disponible",
    },
    {
      id: 2,
      nombre: "Mouse RGB",
      categoria: "Accesorios",
      precio: "S/. 150",
      stock: 25,
      estado: "Disponible",
    },
    {
      id: 3,
      nombre: "Teclado Mecánico",
      categoria: "Gaming",
      precio: "S/. 420",
      stock: 5,
      estado: "Bajo Stock",
    },
    {
      id: 4,
      nombre: "Monitor 144Hz",
      categoria: "Pantallas",
      precio: "S/. 1,250",
      stock: 8,
      estado: "Disponible",
    },
  ];

  return (

    <div className="dashboard">

      <Sidebar />

      <main className="mainContent">

        {/* HEADER */}
        <div className="headerSection">

          <div>

            <span className="dashboardBadge">
              Productos
            </span>

            <h1>
              Gestión de Productos
            </h1>

            <p>
              Administra inventario, precios y categorías.
            </p>

          </div>

          <button className="newBtn">

            <Plus size={18} />

            Nuevo Producto

          </button>

        </div>

        {/* CARDS */}
        <div className="cards">

          {/* CARD */}
          <div className="card blue">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Productos Totales
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +12%

                </span>

              </div>

              <h2>
                1,243
              </h2>

              <span>
                Productos registrados
              </span>

            </div>

            <div className="cardIcon">
              <Package size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card green">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Stock Disponible
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +8%

                </span>

              </div>

              <h2>
                5,420
              </h2>

              <span>
                Productos en almacén
              </span>

            </div>

            <div className="cardIcon">
              <Boxes size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card orange">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Ventas
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +18%

                </span>

              </div>

              <h2>
                S/. 54K
              </h2>

              <span>
                Ventas del mes
              </span>

            </div>

            <div className="cardIcon">
              <TrendingUp size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card red">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Bajo Stock
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +4%

                </span>

              </div>

              <h2>
                12
              </h2>

              <span>
                Productos críticos
              </span>

            </div>

            <div className="cardIcon">
              <AlertTriangle size={32} />
            </div>

          </div>

        </div>

        {/* PANEL */}
        <div className="panel">

          {/* PANEL HEADER */}
          <div className="panelHeader">

            <h3>
              Lista de Productos
            </h3>

            <div className="searchContainer">

              <Search
                size={18}
                className="searchIcon"
              />

              <input
                type="text"
                placeholder="Buscar producto..."
                className="search"
              />

            </div>

          </div>

          {/* TABLE */}
          <table className="table">

            <thead>

              <tr>

                <th>ID</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {productos.map((producto) => (

                <tr key={producto.id}>

                  <td>
                    #{producto.id}
                  </td>

                  <td>

                    <div className="userInfo">

                      <div className="tableAvatar">
                        {producto.nombre.charAt(0)}
                      </div>

                      <span>
                        {producto.nombre}
                      </span>

                    </div>

                  </td>

                  <td>
                    {producto.categoria}
                  </td>

                  <td>
                    {producto.precio}
                  </td>

                  <td>
                    {producto.stock}
                  </td>

                  <td>

                    <span
                      className={
                        producto.estado === "Disponible"
                          ? "status enviado"
                          : "status pendiente"
                      }
                    >

                      {producto.estado}

                    </span>

                  </td>

                  <td>

                    <div className="tableActions">

                      <button className="tableActionBtn">

                        <Eye size={18} />

                      </button>

                      <button className="tableActionBtn">

                        <Pencil size={18} />

                      </button>

                      <button className="tableActionBtn delete">

                        <Trash2 size={18} />

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </main>

    </div>
  );
};

export default Productos;