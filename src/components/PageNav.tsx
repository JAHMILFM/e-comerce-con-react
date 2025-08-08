import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PageNav = () => {
  const [cartItems] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [usuario, setUsuario] = useState<{ nombre: string; tipo: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    setUsuario(null);
    navigate('/login');
  };
  const headerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    zIndex: 1000,
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    borderBottom: '1px solid #e0e0e0'
  }

  const topBarStyle: React.CSSProperties = {
    backgroundColor: '#ed1544',
    color: 'white',
    padding: '8px 0',
    fontSize: '14px',
    textAlign: 'center',
    width: '100%'
  }

  const mainHeaderStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 20px',
    width: '100%',
    maxWidth: 'none',
    margin: 0
  }

  const logoStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    color: '#333',
    fontSize: '24px',
    fontWeight: 'bold'
  }

  const navStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    listStyle: 'none',
    margin: 0,
    padding: 0
  }

  const navLinkStyle: React.CSSProperties = {
    textDecoration: 'none',
    color: '#333',
    fontSize: '16px',
    fontWeight: '500',
    padding: '8px 12px',
    borderRadius: '6px',
    transition: 'all 0.2s ease'
  }

  const actionsStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  }

  const iconButtonStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '6px',
    position: 'relative',
    fontSize: '18px',
    color: '#333',
    transition: 'background-color 0.2s ease'
  }

  const cartBadgeStyle: React.CSSProperties = {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    backgroundColor: '#ef4444',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold'
  }

  const buttonStyle: React.CSSProperties = {
    padding: '8px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    border: 'none',
    cursor: 'pointer'
  }

  const primaryButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: '#e69122',
    color: 'white'
  }

  const secondaryButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: 'transparent',
    color: '#e69122',
    border: '1px solid #e69122'
  }

  const mobileMenuButtonStyle: React.CSSProperties = {
    display: 'none',
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    padding: '8px'
  }

  const mobileMenuStyle: React.CSSProperties = {
    display: showMobileMenu ? 'block' : 'none',
    backgroundColor: 'white',
    borderTop: '1px solid #e0e0e0',
    padding: '20px',
    width: '100%'
  }

  const mobileNavStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  }

  return (
    <>
      <header style={headerStyle}>
        <div style={topBarStyle}>
          🚚 Envío gratis en compras mayores a $50 | 📞 Soporte: (555) 123-4567
        </div>

        <div style={mainHeaderStyle}>
          <button 
            style={{...mobileMenuButtonStyle, display: window.innerWidth <= 768 ? 'block' : 'none'}}
            onClick={() => setShowMobileMenu(!showMobileMenu)}>
            ☰
          </button>

          <Link to="/" style={logoStyle}>
            <div className="m-1 p-1 d-inline-block">
              <img 
                src="https://www.myquickone.com/assets_one/img/servicios/iconotienda.png" 
                className="img-fluid" 
                style={{ maxWidth: '30px', height: 'auto' }} 
                alt="Icono Tienda" 
              />
            </div>
            Tecnoblade
          </Link>

          <nav style={{...navStyle, display: window.innerWidth <= 768 ? 'none' : 'flex'}}>
            <Link to="/main" style={navLinkStyle}>Inicio</Link>
            <Link to="/Producto" style={navLinkStyle}>Productos</Link>
            <a href="/Ofert" style={navLinkStyle}>Ofertas</a>
            <Link to="/usuario" style={navLinkStyle}>Usuario</Link>
            <a href="/Soport" style={navLinkStyle}>Soporte</a>
            {usuario?.tipo === "admin" && (
                <Link to="/admin" style={navLinkStyle}>Administrador</Link>
              )}

          </nav>

          <div style={actionsStyle}>
            <button style={iconButtonStyle}>
              <Link to="/carrito">🛒</Link>
              {cartItems > 0 && (
                <span style={cartBadgeStyle}>{cartItems}</span>
              )}
            </button>

            {!usuario ? (
              <>
                <Link to="/login" style={secondaryButtonStyle}>Iniciar Sesión</Link>
                <Link to="/register" style={primaryButtonStyle}>Registrarse</Link>
              </>
            ) : (
              <>
                <span style={{ fontWeight: 'bold', marginRight: '8px' }}>
                   <h5>{usuario.nombre}</h5>
                </span>
                <button onClick={cerrarSesion} style={secondaryButtonStyle}>
                  Cerrar Sesión
                </button>
              </>
            )}
          </div>
        </div>

        <div style={mobileMenuStyle}>
          <nav style={mobileNavStyle}>
            <Link to="/" style={navLinkStyle}>🏠 Inicio</Link>
            <Link to="/main" style={navLinkStyle}>📱 Productos</Link>
            <Link to="/usuario" style={navLinkStyle}>👤 Usuario</Link>
            <a href="#ofertas" style={navLinkStyle}>🏷️ Ofertas</a>
            <a href="#soporte" style={navLinkStyle}>💬 Soporte</a>
          </nav>
        </div>
      </header>

      <div style={{ height: '110px' }} />
    </>
  );
};

export default PageNav;