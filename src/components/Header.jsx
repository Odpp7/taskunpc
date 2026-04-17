import "./Header.css";

function Header({ totalPendientes }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <span className="header-icon"></span>
          <div className="header-text">
            <h1 className="header-title">TaskUPC</h1>
            <span className="header-subtitle">Mi Gestor Académico</span>
          </div>
        </div>
        <div className="header-badge">
          <span className="badge-numero">{totalPendientes}</span>
          <span className="badge-texto">pendiente{totalPendientes !== 1 ? "s" : ""}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;