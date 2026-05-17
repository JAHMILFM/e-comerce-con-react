// ===============================
// Usuarios.tsx
// ===============================

import {
  Users,
  UserPlus,
  Shield,
  Mail,
  Search,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import "../CSS/admin.css";

const Usuarios = () => {

  const usuarios = [
    {
      nombre: "Anthony",
      correo: "anthony@gmail.com",
      rol: "Administrador",
      estado: "Activo",
    },
    {
      nombre: "Juan",
      correo: "juan@gmail.com",
      rol: "Cliente",
      estado: "Activo",
    },
    {
      nombre: "Camila",
      correo: "camila@gmail.com",
      rol: "Editor",
      estado: "Inactivo",
    },
    {
      nombre: "Diego",
      correo: "diego@gmail.com",
      rol: "Cliente",
      estado: "Activo",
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
              Usuarios
            </span>

            <h1>
              Gestión de Usuarios
            </h1>

            <p>
              Administra usuarios, roles y estados de acceso.
            </p>

          </div>

          <button className="newBtn">
            + Nuevo Usuario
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
                  Usuarios Totales
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +12%

                </span>

              </div>

              <h2>
                1,248
              </h2>

              <span>
                Usuarios registrados
              </span>

            </div>

            <div className="cardIcon">
              <Users size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card green">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Nuevos Usuarios
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +8%

                </span>

              </div>

              <h2>
                245
              </h2>

              <span>
                Este mes
              </span>

            </div>

            <div className="cardIcon">
              <UserPlus size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card orange">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Administradores
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +2%

                </span>

              </div>

              <h2>
                12
              </h2>

              <span>
                Usuarios con acceso total
              </span>

            </div>

            <div className="cardIcon">
              <Shield size={32} />
            </div>

          </div>

          {/* CARD */}
          <div className="card red">

            <div className="cardGlow"></div>

            <div className="cardInfo">

              <div className="cardTop">

                <p>
                  Correos Enviados
                </p>

                <span className="growth">

                  <ArrowUpRight size={14} />

                  +24%

                </span>

              </div>

              <h2>
                8,420
              </h2>

              <span>
                Emails procesados
              </span>

            </div>

            <div className="cardIcon">
              <Mail size={32} />
            </div>

          </div>

        </div>

        {/* PANEL */}
        <div className="panel">

          {/* PANEL HEADER */}
          <div className="panelHeader">

            <h3>
              Lista de Usuarios
            </h3>

            <div className="searchContainer">

              <Search
                size={18}
                className="searchIcon"
              />

              <input
                type="text"
                placeholder="Buscar usuario..."
                className="search"
              />

            </div>

          </div>

          {/* TABLE */}
          <table className="table">

            <thead>

              <tr>

                <th>Usuario</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {usuarios.map((usuario) => (

                <tr key={usuario.correo}>

                  <td>

                    <div className="userInfo">

                      <div className="tableAvatar">

                        {usuario.nombre.charAt(0)}

                      </div>

                      <span>
                        {usuario.nombre}
                      </span>

                    </div>

                  </td>

                  <td>
                    {usuario.correo}
                  </td>

                  <td>
                    {usuario.rol}
                  </td>

                  <td>

                    <span
                      className={
                        usuario.estado === "Activo"
                          ? "status enviado"
                          : "status pendiente"
                      }
                    >

                      {usuario.estado}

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

      </main>

    </div>
  );
};

export default Usuarios;