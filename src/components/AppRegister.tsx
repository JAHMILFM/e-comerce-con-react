import React, { useState } from "react";
import { Mail, Lock, User, Phone } from "lucide-react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

const AppRegister = () => {
  const [formData, setFormData] = useState({
    id: "",
    password: "",
    nombre: "",
    correo: "",
    telefono: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.id || !formData.password || !formData.nombre || !formData.correo) {
      setMensaje("❌ Todos los campos son obligatorios.");
      return;
    }

    try {
      const { data: usuarios } = await axios.get("http://localhost:3001/Usuario");
      const existe = usuarios.find((u: any) => u.id === formData.id || u.correo === formData.correo);
      if (existe) {
        setMensaje("❌ El ID o correo ya está registrado.");
        return;
      }

      await axios.post("http://localhost:3001/Usuario", {
        ...formData,
        tipo: "cliente",
        uuid: uuidv4(),
      });

      setMensaje("✅ Usuario registrado correctamente.");
      setFormData({
        id: "",
        password: "",
        nombre: "",
        correo: "",
        telefono: "",
      });
    } catch (error) {
      console.error("Error al registrar:", error);
      setMensaje("❌ Error al conectar con el servidor.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg rounded-4">
            <div className="card-header text-center pt-4">
              <h3 className="fw-bold">Crear Cuenta</h3>
              <p className="text-muted">Regístrate para empezar</p>
            </div>
            <div className="card-body px-4 py-3">
              {mensaje && (
                <div className={`alert ${mensaje.startsWith("✅") ? "alert-success" : "alert-danger"}`} role="alert">
                  {mensaje}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                {/* ID */}
                <div className="mb-3">
                  <label className="form-label">ID de usuario</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <User className="text-muted" size={18} />
                    </span>
                    <input
                      type="text"
                      id="id"
                      className="form-control"
                      placeholder="Ingrese su ID de Usuario"
                      value={formData.id}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Nombre */}
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    id="nombre"
                    className="form-control"
                    placeholder="Nombre completo"
                    value={formData.nombre}
                    onChange={handleChange}
                  />
                </div>

                {/* Correo */}
                <div className="mb-3">
                  <label className="form-label">Correo electrónico</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <Mail className="text-muted" size={18} />
                    </span>
                    <input
                      type="email"
                      id="correo"
                      className="form-control"
                      placeholder="correo@gmail.com"
                      value={formData.correo}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Teléfono */}
                <div className="mb-3">
                  <label className="form-label">Teléfono</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <Phone className="text-muted" size={18} />
                    </span>
                    <input
                      type="text"
                      id="telefono"
                      className="form-control"
                      placeholder="912345678"
                      value={formData.telefono}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Contraseña */}
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <Lock className="text-muted" size={18} />
                    </span>
                    <input
                      type="password"
                      id="password"
                      className="form-control"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-success w-100 fw-bold py-2">
                  Registrarme
                </button>
              </form>
            </div>
            <div className="card-footer text-center py-3">
              <small>
                ¿Ya tienes una cuenta?{" "}
                <a href="/login" className="fw-semibold text-primary text-decoration-none">
                  Inicia sesión
                </a>
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppRegister;
