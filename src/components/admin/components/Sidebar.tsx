// ===============================
// Sidebar.tsx
// ===============================

import {
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  FileText,
  Plus,
  ChevronRight,
  Sparkles,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import "../CSS/admin.css";

const Sidebar = () => {

  const menuItems = [
    {
      name: "Dashboard",
      icon: <BarChart3 size={20} />,
      path: "/admin",
    },
    {
      name: "Productos",
      icon: <Package size={20} />,
      path: "/admin/productos",
    },
    {
      name: "Crear Producto",
      icon: <Plus size={20} />,
      path: "/admin/crear-producto",
    },
    {
      name: "Pedidos",
      icon: <ShoppingCart size={20} />,
      path: "/admin/pedidos",
    },
    {
      name: "Usuarios",
      icon: <Users size={20} />,
      path: "/admin/usuarios",
    },
    {
      name: "Ventas",
      icon: <DollarSign size={20} />,
      path: "/admin/ventas",
    },
    {
      name: "Reportes",
      icon: <FileText size={20} />,
      path: "/admin/reportes",
    },
  ];

  return (

    <aside className="sidebar">

      {/* TOP */}
      <div>

        {/* LOGO */}
        <div className="logo">

          <div className="logoIcon">
            <Sparkles size={20} />
          </div>

          <div>
            <h2>Admin</h2>

            <span className="logoSubtext">
              Panel Administrativo
            </span>
          </div>

        </div>

        {/* MENU */}
        <nav className="menu">

          {menuItems.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "menuItem active"
                  : "menuItem"
              }
            >

              <div className="menuLeft">

                <span className="menuIcon">
                  {item.icon}
                </span>

                <span>
                  {item.name}
                </span>

              </div>

              <ChevronRight
                size={16}
                className="menuArrow"
              />

            </NavLink>

          ))}

        </nav>

      </div>

      {/* BOTTOM */}
      <div className="sidebarBottom">

        <div className="sidebarActions">

          <button className="sidebarActionBtn">
            <Settings size={18} />
            Configuración
          </button>

          <button className="sidebarActionBtn logout">
            <LogOut size={18} />
            Cerrar Sesión
          </button>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;