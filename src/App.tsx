"use client"

import { useState } from "react"
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom"

import { PayPalScriptProvider } from "@paypal/react-paypal-js"

// ================= CLIENTE =================

import AppLayout from "./components/AppLayaout"
import PageMain from "./components/PageMain"
import PageUsuario from "./components/PageUsuario"
import PageProduct from "./components/PageProduct"
import PageOfert from "./components/PageOfert"
import PageSoport from "./components/PageSoport"
import AppLogin from "./components/AppLogin"
import AppRegister from "./components/AppRegister"
import AppCarrito from "./components/AppCarrito"
import AppProducto from "./components/AppProducto"

// ================= ADMIN =================

import Dashboard from "./components/admin/Pages/Dashboard"
import Productos from "./components/admin/Pages/Productos"
import Usuarios from "./components/admin/Pages/Usuarios"
import Ventas from "./components/admin/Pages/Ventas"
import Pedidos from "./components/admin/Pages/Pedidos"
import Reportes from "./components/admin/Pages/Reportes"
import CrearProducto from "./components/admin/Pages/CrearProducto"
import EditarProducto from "./components/admin/Pages/EditarProducto"

// ================= ROUTER =================

const router = createBrowserRouter([
  
  // ================= CLIENTE =================

  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <PageMain />,
      },

      {
        path: "main",
        element: <PageMain />,
      },

      {
        path: "usuario",
        element: <PageUsuario />,
      },

      {
        path: "Producto",
        element: <PageProduct />,
      },

      {
        path: "Ofert",
        element: <PageOfert />,
      },

      {
        path: "Soport",
        element: <PageSoport />,
      },

      {
        path: "login",
        element: <AppLogin />,
      },

      {
        path: "register",
        element: <AppRegister />,
      },

      {
        path: "carrito",
        element: <AppCarrito />,
      },

      {
        path: "productos/:id",
        element: <AppProducto />,
      },
    ],
  },

  // ================= ADMIN =================

  {
    path: "/admin",
    element: <Dashboard />,
  },

  {
    path: "/admin/productos",
    element: <Productos />,
  },

  {
    path: "/admin/usuarios",
    element: <Usuarios />,
  },

  {
    path: "/admin/ventas",
    element: <Ventas />,
  },

  {
    path: "/admin/pedidos",
    element: <Pedidos />,
  },

  {
    path: "/admin/reportes",
    element: <Reportes />,
  },

  {
    path: "/admin/crear-producto",
    element: <CrearProducto />,
  },

  {
    path: "/admin/editar-producto/:id",
    element: <EditarProducto />,
  },
])

// ================= APP =================

function App() {
  const [] = useState(0)

  return (
    <PayPalScriptProvider
      options={{
        clientId:
          "ASx22L8g0sBA3T3YoM8RaJ1QuRFjo8D0SyfHmxsdFvE5Ed571bIcW0CQ7ctXjhO1ozNqr69Tad8CRyj0",
        currency: "EUR",
      }}
    >
      <RouterProvider router={router} />
    </PayPalScriptProvider>
  )
}

export default App