// ===============================
// Ventas.tsx
// ===============================

import {
  DollarSign,
  TrendingUp,
  ShoppingBag,
  CreditCard,
  ArrowUpRight,
  Activity,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import "../CSS/admin.css";

const Ventas = () => {

  const ventasCards = [
    {
      title: "Ventas Totales",
      value: "S/. 15,000",
      growth: "+12%",
      description: "Ingresos del mes",
      icon: <DollarSign size={32} />,
      color: "blue",
    },
    {
      title: "Ganancias",
      value: "S/. 7,500",
      growth: "+8%",
      description: "Ganancia neta",
      icon: <TrendingUp size={32} />,
      color: "green",
    },
    {
      title: "Pedidos",
      value: "1,248",
      growth: "+18%",
      description: "Órdenes completadas",
      icon: <ShoppingBag size={32} />,
      color: "orange",
    },
    {
      title: "Pagos",
      value: "932",
      growth: "+5%",
      description: "Pagos procesados",
      icon: <CreditCard size={32} />,
      color: "red",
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
              Ventas
            </span>

            <h1>
              Resumen de Ventas
            </h1>

            <p>
              Visualiza el rendimiento y estadísticas de ingresos.
            </p>

          </div>

          <button className="newBtn">
            Exportar Reporte
          </button>

        </div>

        {/* CARDS */}
        <div className="cards">

          {ventasCards.map((card) => (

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

                    <ArrowUpRight size={14} />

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

        {/* BOTTOM */}
        <div className="bottomGrid">

          {/* LEFT */}
          <div className="panel">

            <div className="panelHeader">

              <h3>
                Últimas Ventas
              </h3>

              <button className="panelMiniBtn">
                Ver Todo
              </button>

            </div>

            <table className="table">

              <thead>

                <tr>

                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Monto</th>
                  <th>Estado</th>

                </tr>

              </thead>

              <tbody>

                <tr>

                  <td>#1021</td>
                  <td>Anthony</td>
                  <td>S/. 250</td>
                  <td>
                    <span className="status enviado">
                      Completado
                    </span>
                  </td>

                </tr>

                <tr>

                  <td>#1022</td>
                  <td>Juan</td>
                  <td>S/. 420</td>
                  <td>
                    <span className="status pendiente">
                      Pendiente
                    </span>
                  </td>

                </tr>

                <tr>

                  <td>#1023</td>
                  <td>Camila</td>
                  <td>S/. 180</td>
                  <td>
                    <span className="status enviado">
                      Completado
                    </span>
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

          {/* RIGHT */}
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
                  Conversión
                </span>

                <strong>
                  72%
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
                  Objetivo Mensual
                </span>

                <strong>
                  58%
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
                  Clientes Recurrentes
                </span>

                <strong>
                  86%
                </strong>

              </div>

              <div className="progress">
                <div className="bar greenBar"></div>
              </div>

            </div>

            {/* MINI STATS */}
            <div className="miniStats">

              <div className="miniStatCard">

                <DollarSign size={20} />

                <div>

                  <h4>
                    S/. 4,520
                  </h4>

                  <span>
                    Hoy
                  </span>

                </div>

              </div>

              <div className="miniStatCard">

                <TrendingUp size={20} />

                <div>

                  <h4>
                    +24%
                  </h4>

                  <span>
                    Crecimiento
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

export default Ventas;