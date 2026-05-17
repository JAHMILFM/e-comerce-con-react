// ===============================
// Dashboard.tsx
// ===============================

import {
  Package,
  Users,
  ShoppingCart,
  TrendingUp,
  Bell,
  Search,
  ArrowUpRight,
  Activity,
  Wallet,
  Eye,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import "../CSS/admin.css";

const Dashboard = () => {

  const cards = [
    {
      title: "Total de Productos",
      value: "1,243",
      description: "Productos activos",
      growth: "+12%",
      icon: <Package size={34} />,
      color: "blue",
    },
    {
      title: "Usuarios Activos",
      value: "856",
      description: "Usuarios registrados",
      growth: "+8%",
      icon: <Users size={34} />,
      color: "green",
    },
    {
      title: "Pedidos Totales",
      value: "2,341",
      description: "Órdenes procesadas",
      growth: "+18%",
      icon: <ShoppingCart size={34} />,
      color: "orange",
    },
    {
      title: "Ingresos",
      value: "S/. 54,280",
      description: "Este mes",
      growth: "+24%",
      icon: <TrendingUp size={34} />,
      color: "red",
    },
  ];

  return (

    <div className="dashboard">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <main className="mainContent">

        {/* TOPBAR */}
        <header className="topbar">

          <div className="searchContainer">

            <Search
              size={18}
              className="searchIcon"
            />

            <input
              type="text"
              placeholder="Buscar productos, usuarios..."
              className="search"
            />

          </div>

          <div className="profile">

            <button className="notificationBtn">

              <Bell size={18} />

              <span className="notificationDot"></span>

            </button>

            <div className="profileCard">

              <div className="avatar">
                A
              </div>

              <div>

                <h4>
                  Administrador
                </h4>

                <span>
                  Admin Principal
                </span>

              </div>

            </div>

          </div>

        </header>

        {/* HEADER */}
        <div className="headerSection">

          <div>

            <span className="dashboardBadge">
              Dashboard
            </span>

            <h1>
              Bienvenido de nuevo
            </h1>

            <p>
              Aquí tienes un resumen general de tu negocio.
            </p>

          </div>

          <button className="newBtn">
            + Nuevo Producto
          </button>

        </div>

        {/* CARDS */}
        <div className="cards">

          {cards.map((card) => (

            <div
              key={card.title}
              className={`card ${card.color}`}
            >

              <div className="cardGlow"></div>

              <div className="cardInfo">

                <div className="cardTop">

                  <p>
                    {card.title}
                  </p>

                  <span className="growth">

                    <ArrowUpRight size={15} />

                    {card.growth}

                  </span>

                </div>

                <h2>
                  {card.value}
                </h2>

                <span>
                  {card.description}
                </span>

              </div>

              <div className="cardIcon">
                {card.icon}
              </div>

            </div>

          ))}

        </div>

        {/* BOTTOM GRID */}
        <div className="bottomGrid">

          {/* LEFT */}
          <div className="panel">

            <div className="panelHeader">

              <h3>
                Acciones Rápidas
              </h3>

              <button className="panelMiniBtn">
                Ver Todo
              </button>

            </div>

            <div className="quickActions">

              <button>

                <Package size={18} />

                Ver Productos

              </button>

              <button>

                <Users size={18} />

                Gestionar Usuarios

              </button>

              <button>

                <ShoppingCart size={18} />

                Ver Pedidos

              </button>

              <button>

                <Eye size={18} />

                Ver Reportes

              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="panel">

            <div className="panelHeader">

              <h3>
                Estadísticas
              </h3>

              <Activity size={20} />

            </div>

            {/* STAT */}
            <div className="stat">

              <div className="statTop">

                <span>
                  Tasa de Conversión
                </span>

                <strong>
                  3.24%
                </strong>

              </div>

              <div className="progress">
                <div className="bar blueBar"></div>
              </div>

            </div>

            {/* STAT */}
            <div className="stat">

              <div className="statTop">

                <span>
                  Ticket Promedio
                </span>

                <strong>
                  S/. 245.60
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
                  Clientes Nuevos
                </span>

                <strong>
                  124
                </strong>

              </div>

              <div className="progress">
                <div className="bar greenBar"></div>
              </div>

            </div>

            {/* MINI STATS */}
            <div className="miniStats">

              <div className="miniStatCard">

                <Wallet size={20} />

                <div>

                  <h4>
                    S/. 12,540
                  </h4>

                  <span>
                    Ganancias
                  </span>

                </div>

              </div>

              <div className="miniStatCard">

                <Activity size={20} />

                <div>

                  <h4>
                    98%
                  </h4>

                  <span>
                    Rendimiento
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

export default Dashboard;