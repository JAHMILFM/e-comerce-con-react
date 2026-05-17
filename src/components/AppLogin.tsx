"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Lock, Eye, EyeOff, User } from "lucide-react";

import { useState } from "react";

import UsuarioData from "../data/db.json";

// ================= VALIDACIONES =================

const formSchema = z.object({
  id: z.string().min(3, {
    message: "El ID debe tener al menos 3 caracteres.",
  }),

  password: z.string().min(3, {
    message: "La contraseña debe tener al menos 3 caracteres.",
  }),

  rememberMe: z.boolean().default(false).optional(),
});

// ================= COMPONENTE =================

export default function AppLogin() {
  const [showPassword, setShowPassword] = useState(false);

  // ================= REACT HOOK FORM =================

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      id: "",
      password: "",
      rememberMe: false,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  // ================= LOGIN =================

  function onSubmit(values: z.infer<typeof formSchema>) {

    // obtiene usuarios del db.json
    const usuarios = UsuarioData.Usuario;

    // busca usuario
    const usuario = usuarios.find(
      (u) => u.id === values.id
    );

    // usuario no encontrado
    if (!usuario) {
      alert("Usuario no encontrado");
      return;
    }

    // contraseña incorrecta
    if (usuario.password !== values.password) {
      alert("Contraseña incorrecta");
      return;
    }

    // guarda usuario en localStorage
    localStorage.setItem(
      "usuario",
      JSON.stringify(usuario)
    );

    alert(`Bienvenido, ${usuario.nombre}`);

    // =========================
    // REDIRECCION POR TIPO
    // =========================

    if (usuario.tipo === "admin") {

      // ADMIN
      window.location.href = "/admin";

    } else {

      // CLIENTE
      window.location.href = "/main";
    }
  }

  // ================= HTML =================

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6 col-lg-5">

          <div className="card shadow-lg rounded-4">

            {/* HEADER */}

            <div className="card-header text-center pt-4">

              <h3 className="fw-bold">
                Tecnoblade
              </h3>

              <p className="text-muted">
                ¡Bienvenido de nuevo! Inicia sesión con tu ID.
              </p>

            </div>

            {/* BODY */}

            <div className="card-body px-4 py-3">

              <form onSubmit={handleSubmit(onSubmit)}>

                {/* ID */}

                <div className="mb-3">

                  <label className="form-label">
                    Ingrese su ID
                  </label>

                  <div className="input-group">

                    <span className="input-group-text bg-white">

                      <User
                        className="text-muted"
                        size={18}
                      />

                    </span>

                    <input
                      type="text"
                      className={`form-control ${
                        errors.id ? "is-invalid" : ""
                      }`}
                      placeholder="Usuario"
                      {...register("id")}
                    />

                    {errors.id && (
                      <div className="invalid-feedback">
                        {errors.id.message}
                      </div>
                    )}

                  </div>
                </div>

                {/* PASSWORD */}

                <div className="mb-3">

                  <label className="form-label">
                    Contraseña
                  </label>

                  <div className="input-group">

                    <span className="input-group-text bg-white">

                      <Lock
                        className="text-muted"
                        size={18}
                      />

                    </span>

                    <input
                      type={showPassword ? "text" : "password"}
                      className={`form-control ${
                        errors.password ? "is-invalid" : ""
                      }`}
                      placeholder="••••••••"
                      {...register("password")}
                    />

                    <span
                      className="input-group-text bg-white"
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? (
                        <EyeOff
                          className="text-muted"
                          size={18}
                        />
                      ) : (
                        <Eye
                          className="text-muted"
                          size={18}
                        />
                      )}
                    </span>

                    {errors.password && (
                      <div className="invalid-feedback">
                        {errors.password.message}
                      </div>
                    )}

                  </div>
                </div>

                {/* RECORDAR */}

                <div className="d-flex justify-content-between align-items-center mb-3">

                  <div className="form-check">

                    <input
                      type="checkbox"
                      id="rememberMe"
                      className="form-check-input"
                      {...register("rememberMe")}
                    />

                    <label
                      htmlFor="rememberMe"
                      className="form-check-label"
                    >
                      Recordar
                    </label>

                  </div>

                  <a
                    href="#"
                    className="text-decoration-none text-primary small"
                  >
                    ¿Olvidaste tu contraseña?
                  </a>

                </div>

                {/* BOTON */}

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-bold"
                >
                  Iniciar Sesión
                </button>

              </form>
            </div>

            {/* FOOTER */}

            <div className="card-footer text-center py-3">

              <small>
                ¿No tienes una cuenta?{" "}

                <a
                  href="#"
                  className="text-decoration-none fw-semibold text-primary"
                >
                  Regístrate
                </a>

              </small>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}