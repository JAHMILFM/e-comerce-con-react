import type React from "react"
import { faqData, recentTickets } from '../data/faqData'
import { useState } from "react"
import axios from "axios"
import {Search, MessageCircle, Phone, Mail, Book, HelpCircle, Send,
  ChevronDown, ChevronUp, User, Clock, FileText, Video, Download,
  Headphones, Shield, Settings, CreditCard, Truck, RefreshCw, } from "lucide-react"
import './css/Soport.css';

const PageSoport = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "agent",
      content: "¡Hola! Soy Carlos, tu agente de soporte. ¿En qué puedo ayudarte hoy?",
      time: "Ahora",
    },
  ])
  
  const [chatInput, setChatInput] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "medium",
  })

  const supportCategories = [
    { id: "all", name: "Todas", icon: HelpCircle, color: "#3b82f6" },
    { id: "account", name: "Cuenta", icon: User, color: "#10b981" },
    { id: "billing", name: "Facturación", icon: CreditCard, color: "#f59e0b" },
    { id: "technical", name: "Técnico", icon: Settings, color: "#ef4444" },
    { id: "shipping", name: "Envíos", icon: Truck, color: "#8b5cf6" },
    { id: "returns", name: "Devoluciones", icon: RefreshCw, color: "#06b6d4" },
    { id: "security", name: "Seguridad", icon: Shield, color: "#84cc16" },
  ]
  const quickActions = [
    { title: "Chat en Vivo", description: "Habla con un agente ahora", icon: MessageCircle, color: "#10b981" },
    { title: "Llamar Soporte", description: "+34 900 123 456", icon: Phone, color: "#3b82f6" },
    { title: "Enviar Email", description: "soporte@empresa.com", icon: Mail, color: "#f59e0b" },
    { title: "Centro de Ayuda", description: "Guías y tutoriales", icon: Book, color: "#8b5cf6" },
  ]
  const resources = [
    { title: "Guía de Inicio Rápido", type: "PDF", icon: FileText, downloads: 1250 },
    { title: "Tutorial en Video", type: "Video", icon: Video, downloads: 890 },
    { title: "Manual de Usuario", type: "PDF", icon: Download, downloads: 2100 },
    { title: "Preguntas Frecuentes", type: "Web", icon: HelpCircle, downloads: 3400 },
  ]

  const toggleFaq = (id: number) => {
    setExpandedFaq(expandedFaq === id ? null : id)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const ticketData = {
      id: Date.now().toString(),
      nombre: formData.name,
      correo: formData.email,
      asunto: formData.subject,
      prioridad: formData.priority,
      mensaje: formData.message
    }
    try {
      await axios.post("http://localhost:3000/reporte", ticketData)
      alert("Ticket enviado correctamente")
      setFormData({ name: "", email: "", subject: "", message: "", priority: "medium" })
    } catch (error) {
      console.error("Error al enviar ticket:", error)
      alert("Error al enviar el ticket. Intenta nuevamente.")
    }
  }

  const handleSendMessage = () => {
  if (chatInput.trim() === "") return

  const userMessage = { sender: "user", content: chatInput, time: "Ahora" }
  setChatMessages((prev) => [...prev, userMessage])
  const lowerMessage = chatInput.toLowerCase()

  setChatInput("")

  setTimeout(() => {
    let reply = "Gracias por tu mensaje. Un agente te responderá en breve."

    if (lowerMessage.includes("hola") || lowerMessage.includes("buenas")) {
      reply = "¡Hola! ¿En qué puedo ayudarte hoy?"
    } else if (lowerMessage.includes("envío") || lowerMessage.includes("enviado")) {
      reply = "¿Podrías proporcionarme tu número de pedido para revisar el estado del envío?"
    } else if (lowerMessage.includes("reembolso") || lowerMessage.includes("devolución")) {
      reply = "Para devoluciones o reembolsos, asegúrate de tener tu factura a mano. ¿Deseas iniciar una devolución?"
    } else if (lowerMessage.includes("cuenta")) {
      reply = "¿Estás teniendo problemas para acceder a tu cuenta o deseas cambiar la contraseña?"
    } else if (lowerMessage.includes("gracias")) {
      reply = "¡Con gusto! Estamos aquí para ayudarte."
    }

    const agentReply = { sender: "agent", content: reply, time: "Ahora" }
    setChatMessages((prev) => [...prev, agentReply])
  }, 1000)
}


  const filteredFaqs = faqData.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusColorClass = (status: string) => {
    switch (status) {
      case "resolved": return "resolved"
      case "in-progress": return "in-progress"
      case "pending": return "pending"
      default: return ""
    }
  }

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case "resolved": return "#10b981"
      case "in-progress": return "#f59e0b"
      case "pending": return "#ef4444"
      default: return "#6b7280"
    }
  }

  const getStatusBackgroundColor = (status: string) => {
    switch (status) {
      case "resolved": return "#10b98120"
      case "in-progress": return "#f59e0b20"
      case "pending": return "#ef444420"
      default: return "#6b728020"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "resolved": return "Resuelto"
      case "in-progress": return "En Progreso"
      case "pending": return "Pendiente"
      default: return "Desconocido"
    }
  }

  return (
    <div className="container">
      <div className="wrapper">
        {/* Header de soporte */}
        <div className="headerSection">
          <h1 className="mainTitle">🎧 Centro de Soporte</h1>
          <p className="subtitle">
            Estamos aquí para ayudarte. Encuentra respuestas rápidas o contacta con nuestro equipo
          </p>

          <div className="searchContainer">
            <div className="searchBox">
              <Search size={20} className="searchIcon" />
              <input
                type="text"
                placeholder="Buscar en el centro de ayuda..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="searchInput"
              />
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="quickActionsSection">
          <h2 className="sectionTitle">🚀 Acciones Rápidas</h2>
          <br></br>
          <div className="quickActionsGrid">
            {quickActions.map((action, index) => (
              <div
                key={index}
                className="quickActionCard"
                style={{ borderLeft: `4px solid ${action.color}` }} // Mantener inline para colores dinámicos
                onClick={() => {
                  if (action.title === "Chat en Vivo") setChatOpen(true)
                }}
              >
                <div className="quickActionIcon" style={{ backgroundColor: `${action.color}20` }}>
                  <action.icon size={24} color={action.color} />
                </div>
                <div className="quickActionContent">
                  <h3 className="quickActionTitle">{action.title}</h3>
                  <p className="quickActionDescription">{action.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categorías */}
        <div className="categoriesSection">
          <h2 className="sectionTitle">📂 Categorías de Ayuda</h2>
          <br></br>
          <div className="categoriesGrid">
            {supportCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`categoryCard ${selectedCategory === category.id ? "activeCategoryCard" : ""}`}
                style={{ borderTop: `4px solid ${category.color}` }} // Mantener inline para colores dinámicos
              >
                <div className="categoryIcon" style={{ backgroundColor: `${category.color}20` }}>
                  <category.icon size={24} color={category.color} />
                </div>
                <span className="categoryName">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="faqSection">
          <div className="sectionHeader">
            <h2 className="sectionTitle">❓ Preguntas Frecuentes</h2>
            <span className="resultsCount">{filteredFaqs.length} preguntas encontradas</span>
          </div>
          <div className="faqList">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="faqItem">
                <button onClick={() => toggleFaq(faq.id)} className="faqQuestion">
                  <span>{faq.question}</span>
                  {expandedFaq === faq.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedFaq === faq.id && (
                  <div className="faqAnswer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tickets recientes y formulario */}
        <div className="twoColumnSection">
          {/* Tickets recientes */}
          <div className="ticketsSection">
            <h2 className="sectionTitle">🎫 Tickets Recientes</h2>
            <br></br>
            <div className="ticketsList">
              {recentTickets.map((ticket) => (
                <div key={ticket.id} className="ticketItem">
                  <div className="ticketHeader">
                    <span className="ticketId">{ticket.id}</span>
                    <div
                      className={`ticketStatus ${getStatusColorClass(ticket.status)}`}
                      style={{ // Mantener inline para colores dinámicos
                        backgroundColor: getStatusBackgroundColor(ticket.status),
                        color: getStatusTextColor(ticket.status),
                      }}
                    >
                      {getStatusText(ticket.status)}
                    </div>
                  </div>
                  <h3 className="ticketSubject">{ticket.subject}</h3>
                  <div className="ticketMeta">
                    <span className="ticketDate">
                      <Clock size={14} />
                      {ticket.date}
                    </span>
                    <span className="ticketAgent">
                      <User size={14} />
                      {ticket.agent}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario de contacto */}
          <div className="contactSection">
            <h2 className="sectionTitle">📝 Crear Ticket</h2>
            <br></br>
            <form onSubmit={handleSubmit} className="contactForm">
              <div className="formRow">
                <div className="inputGroup">
                  <label className="label">Nombre</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="input"
                    required
                  />
                </div>
                <div className="inputGroup">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="input"
                    required
                  />
                </div>
              </div>

              <div className="inputGroup">
                <label className="label">Asunto</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  className="input"
                  required
                />
              </div>

              <div className="inputGroup">
                <label className="label">Prioridad</label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange("priority", e.target.value)}
                  className="select"
                >
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                  <option value="urgent">Urgente</option>
                </select>
              </div>

              <div className="inputGroup">
                <label className="label">Mensaje</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  className="textarea"
                  rows={5}
                  placeholder="Describe tu problema o consulta..."
                  required
                />
              </div>

              <button type="submit" className="submitButton">
                <Send size={18} />
                Enviar Ticket
              </button>
            </form>
          </div>
        </div>

        {/* Recursos */}
        <div className="resourcesSection">
          <h2 className="sectionTitle">📚 Recursos Útiles</h2>
          <br></br>
          <div className="resourcesGrid">
            {resources.map((resource, index) => (
              <div key={index} className="resourceCard">
                <div className="resourceIcon">
                  <resource.icon size={32} color="#f3a508" />
                </div>
                <div className="resourceContent">
                  <h3 className="resourceTitle">{resource.title}</h3>
                  <div className="resourceMeta">
                    <span className="resourceType">{resource.type}</span>
                    <span className="resourceDownloads">
                      <Download size={14} />
                      {resource.downloads.toLocaleString()} descargas
                    </span>
                  </div>
                </div>
                <button className="resourceButton">
                  <Download size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

         {/* Chat flotante */}
        {chatOpen && (
          <div className="chatOverlay" onClick={() => setChatOpen(false)}>
            <div className="chatWindow" onClick={(e) => e.stopPropagation()}>
              <div className="chatHeader">
                <div className="chatHeaderInfo">
                  <Headphones size={20} />
                  <div>
                    <h3 className="chatTitle">Chat en Vivo</h3>
                    <p className="chatSubtitle">Agente disponible</p>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="chatCloseButton">
                  ×
                </button>
              </div>
              <div className="chatMessages">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={msg.sender === "agent" ? "agentMessage" : "userMessage"}>
                    <div className="messageAvatar">{msg.sender === "agent" ? "👨‍💼" : "🧑"}</div>
                    <div className="messageContent">
                      <p>{msg.content}</p>
                      <span className="messageTime">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="chatInput">
                <input
                  type="text"
                  placeholder="Escribe tu mensaje..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  className="chatInputField"
                />
                <button className="chatSendButton" onClick={handleSendMessage}>
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PageSoport