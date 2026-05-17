// ===============================
// CrearProducto.tsx
// ===============================

import {
  Package,
  DollarSign,
  Layers3,
  ImagePlus,
  FileText,
  Save,
  Sparkles,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

import "../CSS/admin.css";

const CrearProducto = () => {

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
              Crear Nuevo Producto
            </h1>

            <p>
              Agrega productos con información completa y organizada.
            </p>

          </div>

          <button className="newBtn">

            <Sparkles size={18} />

            Publicar

          </button>

        </div>

        {/* FORM */}
        <div className="createProductGrid">

          {/* LEFT */}
          <div className="formBox">

            <div className="formHeader">

              <h3>
                Información del Producto
              </h3>

              <span>
                Completa todos los campos
              </span>

            </div>

            {/* INPUT */}
            <div className="inputGroup">

              <label>
                Nombre del Producto
              </label>

              <div className="inputIcon">

                <Package size={18} />

                <input
                  type="text"
                  placeholder="Ej: Laptop Gamer"
                />

              </div>

            </div>

            {/* INPUT */}
            <div className="inputGroup">

              <label>
                Precio
              </label>

              <div className="inputIcon">

                <DollarSign size={18} />

                <input
                  type="number"
                  placeholder="Ej: 3500"
                />

              </div>

            </div>

            {/* INPUT */}
            <div className="inputGroup">

              <label>
                Categoría
              </label>

              <div className="inputIcon">

                <Layers3 size={18} />

                <input
                  type="text"
                  placeholder="Ej: Tecnología"
                />

              </div>

            </div>

            {/* INPUT */}
            <div className="inputGroup">

              <label>
                Descripción
              </label>

              <div className="textareaBox">

                <FileText size={18} />

                <textarea
                  placeholder="Describe el producto..."
                ></textarea>

              </div>

            </div>

            {/* BUTTON */}
            <button className="saveBtn">

              <Save size={18} />

              Guardar Producto

            </button>

          </div>

          {/* RIGHT */}
          <div className="uploadPanel">

            <div className="uploadBox">

              <ImagePlus size={48} />

              <h3>
                Subir Imagen
              </h3>

              <p>
                Arrastra una imagen o haz clic para subirla.
              </p>

              <button className="uploadBtn">
                Seleccionar Imagen
              </button>

            </div>

            {/* MINI INFO */}
            <div className="productTips">

              <h3>
                Recomendaciones
              </h3>

              <ul>

                <li>
                  Usa imágenes en alta calidad.
                </li>

                <li>
                  Agrega descripciones claras.
                </li>

                <li>
                  Mantén precios actualizados.
                </li>

                <li>
                  Clasifica bien la categoría.
                </li>

              </ul>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default CrearProducto;