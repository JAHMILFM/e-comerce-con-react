// ===============================
// Pedidos.tsx
// ===============================

import {
  ShoppingCart,
  PackageCheck,
  Truck,
  Clock3,
  ArrowUpRight,
  Search,
  MoreHorizontal,
  Activity,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import "../CSS/admin.css";

const Pedidos = () => {

  const pedidos = [
    {
      id: "#1021",
      cliente: "Anthony",
      producto: "Laptop Gamer",
      total: "S/. 3,500",
      estado: "Enviado",
    },
    {
      id: "#1022",
      cliente: "Juan",
      producto: "Mouse RGB",
      total: "S/. 150",
      estado: "Pendiente",
    },
    {
      id: "#1023",
      cliente: "Camila",
      producto: "Teclado Mecánico",
      total: "S/. 420",
      estado: "Entregado",
    },
    {
      id: "#1024",
      cliente: "Diego",
      producto: "Monitor 144Hz",
      total: "S/. 1,250",
      estado: "Procesando",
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
              Pedidos
            </span>

            <h1>
              Gestión de Pedidos
            </h1>

            <p>
              Controla órdenes, entregas y estados de compra.
            </p>

          </div>

          <button className="newBtn">
            + Nuevo Pedido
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
                  Pedidos Totales
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +14%

                </span>

              </div>

              <h2>
                2,341
              </h2>

              <span>
                Órdenes registradas
              </span>

            </div>

            <div className="cardIcon">
              <ShoppingCart size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card green">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Entregados
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +9%

                </span>

              </div>

              <h2>
                1,820
              </h2>

              <span>
                Pedidos completados
              </span>

            </div>

            <div className="cardIcon">
              <PackageCheck size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card orange">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  En Camino
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +6%

                </span>

              </div>

              <h2>
                324
              </h2>

              <span>
                Pedidos enviados
              </span>

            </div>

            <div className="cardIcon">
              <Truck size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card red">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Pendientes
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +4%

                </span>

              </div>

              <h2>
                197
              </h2>

              <span>
                Órdenes por procesar
              </span>

            </div>

            <div className="cardIcon">
              <Clock3 size={32} />
            </div>

          </div>

        </div>

        {/* BOTTOM GRID */}
        <div className="bottomGrid">

          {/* LEFT PANEL */}
          <div className="panel">

            <div className="panelHeader">

              <h3>
                Lista de Pedidos
              </h3>

              <div className="searchContainer">

                <Search
                  size={18}
                  className="searchIcon"
                />

                <input
                  type="text"
                  placeholder="Buscar pedido..."
                  className="search"
                />

              </div>

            </div>

            {/* TABLE */}
            <table className="table">

              <thead>

                <tr>

                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Producto</th>
                  <th>Total</th>
                  <th>Estado</th>
                  <th>Acciones</th>

                </tr>

              </thead>

              <tbody>

                {pedidos.map((pedido) => (

                  <tr key={pedido.id}>

                    <td>
                      {pedido.id}
                    </td>

                    <td>
                      {pedido.cliente}
                    </td>

                    <td>
                      {pedido.producto}
                    </td>

                    <td>
                      {pedido.total}
                    </td>

                    <td>

                      <span
                        className={
                          pedido.estado === "Entregado"
                            ? "status enviado"
                            : pedido.estado === "Pendiente"
                            ? "status pendiente"
                            : "status procesando"
                        }
                      >

                        {pedido.estado}

                      </span>

                    </td>

                    <td>

                      <button className="tableActionBtn">

                        <MoreHorizontal size={18} />

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* RIGHT PANEL */}
          <div className="panel">

            <div className="panelHeader">

              <h3>
                Rendimiento
              </h3>

              <Activity size={20} />

            </div>

            {/* STAT */}
            <div className="stat">

              <div className="statTop">

                <span>
                  Pedidos Entregados
                </span>

                <strong>
                  82%
                </strong>

              </div>

              <div className="progress">
                <div className="bar greenBar"></div>
              </div>

            </div>

            {/* STAT */}
            <div className="stat">

              <div className="statTop">

                <span>
                  Pedidos Pendientes
                </span>

                <strong>
                  45%
                </strong>

              </div>

              <div className="progress">
                <div className="bar orangeBar"></div>
              </div>

            </div>

            {/* STAT */}
            <div className="stat">

              <div className="statTop">

                <span>
                  Procesamiento
                </span>

                <strong>
                  68%
                </strong>

              </div>

              <div className="progress">
                <div className="bar blueBar"></div>
              </div>

            </div>

            {/* MINI STATS */}
            <div className="miniStats">

              <div className="miniStatCard">

                <Truck size={20} />

                <div>

                  <h4>
                    324
                  </h4>

                  <span>
                    En Camino
                  </span>

                </div>

              </div>

              <div className="miniStatCard">

                <PackageCheck size={20} />

                <div>

                  <h4>
                    1,820
                  </h4>

                  <span>
                    Entregados
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default Pedidos;