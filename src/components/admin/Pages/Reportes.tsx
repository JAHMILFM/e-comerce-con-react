// ===============================
// Reportes.tsx
// ===============================

import {
  FileBarChart,
  TrendingUp,
  DollarSign,
  Users,
  ArrowUpRight,
  Download,
  Calendar,
  Activity,
  PieChart,
  BarChart3,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import "../CSS/admin.css";

const Reportes = () => {

  const reportCards = [
    {
      title: "Reporte Mensual",
      value: "92%",
      description: "Rendimiento general",
      growth: "+12%",
      icon: <FileBarChart size={32} />,
      color: "blue",
    },
    {
      title: "Crecimiento",
      value: "+24%",
      description: "Incremento de ventas",
      growth: "+8%",
      icon: <TrendingUp size={32} />,
      color: "orange",
    },
    {
      title: "Ingresos",
      value: "S/. 54K",
      description: "Ganancias del mes",
      growth: "+18%",
      icon: <DollarSign size={32} />,
      color: "green",
    },
    {
      title: "Usuarios",
      value: "1,248",
      description: "Usuarios activos",
      growth: "+6%",
      icon: <Users size={32} />,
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
              Reportes
            </span>

            <h1>
              Panel de Reportes
            </h1>

            <p>
              Analiza estadísticas y rendimiento del sistema.
            </p>

          </div>

          <button className="newBtn">

            <Download size={18} />

            Exportar PDF

          </button>

        </div>

        {/* CARDS */}
        <div className="cards">

          {reportCards.map((card) => (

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

        {/* BOTTOM GRID */}
        <div className="bottomGrid">

          {/* LEFT */}
          <div className="panel">

            <div className="panelHeader">

              <h3>
                Reportes Recientes
              </h3>

              <Calendar size={20} />

            </div>

            <div className="reportList">

              <div className="reportItem">

                <div className="reportIcon blueBg">
                  <BarChart3 size={18} />
                </div>

                <div className="reportInfo">

                  <h4>
                    Reporte de Ventas
                  </h4>

                  <span>
                    Última actualización hace 2 horas
                  </span>

                </div>

                <button className="tableActionBtn">
                  <Download size={16} />
                </button>

              </div>

              <div className="reportItem">

                <div className="reportIcon orangeBg">
                  <PieChart size={18} />
                </div>

                <div className="reportInfo">

                  <h4>
                    Reporte de Usuarios
                  </h4>

                  <span>
                    Actualizado hoy
                  </span>

                </div>

                <button className="tableActionBtn">
                  <Download size={16} />
                </button>

              </div>

              <div className="reportItem">

                <div className="reportIcon greenBg">
                  <Activity size={18} />
                </div>

                <div className="reportInfo">

                  <h4>
                    Rendimiento General
                  </h4>

                  <span>
                    Actualizado hace 30 min
                  </span>

                </div>

                <button className="tableActionBtn">
                  <Download size={16} />
                </button>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="panel">

            <div className="panelHeader">

              <h3>
                Estadísticas Generales
              </h3>

              <Activity size={20} />

            </div>

            {/* STAT */}
            <div className="stat">

              <div className="statTop">

                <span>
                  Rendimiento del Sistema
                </span>

                <strong>
                  92%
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
                  Crecimiento Mensual
                </span>

                <strong>
                  64%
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
                  Objetivo Anual
                </span>

                <strong>
                  78%
                </strong>

              </div>

              <div className="progress">
                <div className="bar blueBar"></div>
              </div>

            </div>

            {/* MINI STATS */}
            <div className="miniStats">

              <div className="miniStatCard">

                <DollarSign size={20} />

                <div>

                  <h4>
                    S/. 54K
                  </h4>

                  <span>
                    Ingresos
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

export default Reportes;