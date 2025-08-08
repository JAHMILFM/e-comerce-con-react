"use client"

import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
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
import AppAdmin from './components/AppAdmin'
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
const router = createBrowserRouter([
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
        element: <PageProduct/>
      },
      {
        path: "Ofert",
        element: <PageOfert/>
      },
      {
        path: "Soport",
        element: <PageSoport/>
      },
      {
        path: "login",
        element:<AppLogin />
      },
      {
        path: "register",
        element:<AppRegister />
      },
      {
        path: "carrito",
        element: <AppCarrito />
      },
      {
        path: "productos/:id",
        element: <AppProducto />
      },
      {
        path: "admin",
        element: <AppAdmin/>
      }
    ],
  },
])

function App() {
  const [] = useState(0)

  return <PayPalScriptProvider options={{ clientId: "TU_CLIENT_ID", currency: "EUR" }}>
      <RouterProvider router={router} />
    </PayPalScriptProvider>
}

export default App
