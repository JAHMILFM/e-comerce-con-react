// PageUsuario.tsx
"use client"
import { useEffect, useState } from "react"
import {
  User, Mail, Phone, MapPin, Calendar, Edit3, Save,
  Camera, Bell, Shield, Activity, Heart, Star, Award,
} from "lucide-react"
import './css/Usuario.css';

const PageUsuario = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState("profile")
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    bio: "",
    joinDate: "",
  })

  useEffect(() => {
    const stored = localStorage.getItem("usuario")
    if (stored) {
      const user = JSON.parse(stored)
      setUserData({
        name: user.nombre || "",
        email: user.correo || "",
        phone: user.telefono || "",
        location: user.ubicacion || "",
        bio: user.bio || "",
        joinDate: user.creado || "2025",
      })
    }
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setUserData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const stats = [
    { label: "Proyectos", value: "24", icon: Award },
    { label: "Seguidores", value: "1.2k", icon: Heart },
    { label: "Puntuación", value: "4.9", icon: Star },
  ]

  const recentActivity = [
    { action: "Actualizó su perfil", date: "2 horas ago" },
    { action: "Completó un proyecto", date: "1 día ago" },
    { action: "Subió una nueva foto", date: "3 días ago" },
    { action: "Se unió a un grupo", date: "1 semana ago" },
  ]

  return (
    <div className="container">
      <div className="wrapper">
        <div className="profileCard">
          <div className="headerGradient"></div>
          <div className="profileContent">
            <div className="profileHeader">
              <div className="avatarContainer">
                <div className="avatar">
                  <span className="avatarText">
                    {userData.name ? userData.name.split(" ").map((n) => n[0]).join("") : "US"}
                  </span>
                </div>
                <div className="cameraButton">
                  <Camera size={20} />
                </div>
              </div>

              <div className="userInfo">
                <h1 className="userName">{userData.name}</h1>
                <p className="userEmail">
                  <Mail size={16} className="icon" />
                  {userData.email}
                </p>

                <div className="userDetails">
                  {userData.phone && (
                    <span className="detailItem">
                      <Phone size={14} />
                      {userData.phone}
                    </span>
                  )}
                  {userData.location && (
                    <span className="detailItem">
                      <MapPin size={14} />
                      {userData.location}
                    </span>
                  )}
                  <span className="memberBadge">
                    <Calendar size={14} />
                    Miembro desde {userData.joinDate}
                  </span>
                </div>

                <div className="statsContainer">
                  {stats.map((stat, index) => (
                    <div key={index} className="statItem">
                      <div className="statIcon">
                        <stat.icon size={24} />
                      </div>
                      <div className="statValue">{stat.value}</div>
                      <div className="statLabel">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tabsCard">
          <div className="tabsHeader">
            {[{ id: "profile", label: "Perfil", icon: User },
              { id: "settings", label: "Configuración", icon: Shield },
              { id: "activity", label: "Actividad", icon: Activity }].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tabButton ${activeTab === tab.id ? "activeTab" : ""}`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="tabContent">
            {activeTab === "profile" && (
              <div className="profileTab">
                <div className="sectionHeader">
                  <h2 className="sectionTitle">Información Personal</h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`editButton ${isEditing ? "saveButton" : ""}`}
                  >
                    {isEditing ? <><Save size={16} /> Guardar</> : <><Edit3 size={16} /> Editar</>}
                  </button>
                </div>

                <div className="formGrid">
                  {(["name", "email", "phone", "location"] as const).map((field) => (
                    <div key={field} className="inputGroup">
                      <label className="label">
                        {{
                          name: "Nombre completo",
                          email: "Correo electrónico",
                          phone: "Teléfono",
                          location: "Ubicación"
                        }[field]}
                      </label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        value={userData[field]}
                        onChange={(e) => handleInputChange(field, e.target.value)}
                        disabled={!isEditing}
                        className={`input ${isEditing ? "inputEditing" : "inputDisabled"}`}
                      />
                    </div>
                  ))}
                </div>

                <div className="inputGroup">
                  <label className="label">Biografía</label>
                  <textarea
                    value={userData.bio}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                    disabled={!isEditing}
                    rows={4}
                    className={`textarea ${isEditing ? "inputEditing" : "inputDisabled"}`}
                    placeholder="Cuéntanos sobre ti..."
                  />
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="settingsTab">
                <h2 className="sectionTitle">Configuración</h2>
                <div className="settingsSection">
                  <div className="settingsCard">
                    <div className="settingsHeader">
                      <Bell size={24} color="#ffc800ff" />
                      <h3 className="settingsTitle">Notificaciones</h3>
                    </div>
                    <div className="settingsOptions">
                      {["Notificaciones por email", "Notificaciones push", "Marketing"].map((label, index) => (
                        <div key={index} className="settingOption">
                          <div>
                            <div className="optionLabel">{label}</div>
                            <div className="optionDesc">Descripción para {label.toLowerCase()}</div>
                          </div>
                          <div className="toggle"><div className="toggleSlider"></div></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="settingsCard">
                    <div className="settingsHeader">
                      <Shield size={24} color="#10b981" />
                      <h3 className="settingsTitle">Privacidad y Seguridad</h3>
                    </div>
                    <div className="securityOptions">
                      {["Configurar privacidad del perfil", "Cambiar contraseña", "Autenticación de dos factores", "Descargar mis datos"].map((item, index) => (
                        <div key={index} className="securityOption">
                          <span>{item}</span>
                          <div className="arrow">→</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "activity" && (
              <div className="activityTab">
                <h2 className="sectionTitle">Actividad Reciente</h2>
                <div className="activityList">
                  {recentActivity.map((item, index) => (
                    <div key={index} className="activityItem">
                      <div className="activityDot"></div>
                      <div className="activityContent">
                        <div className="activityAction">{item.action}</div>
                        <div className="activityDate">{item.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PageUsuario
