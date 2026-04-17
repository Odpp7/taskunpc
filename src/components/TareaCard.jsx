import "./TareaCard.css"

function TareaCard({ titulo, materia, fecha, completada }) {
  return (
    <div className={`tarea-card ${completada ? "completada" : "pendiente"}`}>
      <div className="tarea-header">
        <h3 className="tarea-titulo">{titulo}</h3>
        <span className={`tarea-estado ${completada ? "estado-completada" : "estado-pendiente"}`}>
          {completada ? "✅ Completada" : "⏳ Pendiente"}
        </span>
      </div>
      <div className="tarea-info">
        <span className="tarea-materia">📚 {materia}</span>
        <span className="tarea-fecha">📅 {fecha}</span>
      </div>
    </div>
  );
}

export default TareaCard;