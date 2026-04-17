import { useNavigate } from "react-router-dom";
import { useTareas } from "../context/TareasContext";
import "./TareaCard.css";

function TareaCard({ id, titulo, materia, fecha, completada }) {
  const { toggleTarea } = useTareas();
  const navigate = useNavigate();

  return (
    <div className={`tarea-card ${completada ? "completada" : "pendiente"}`}>
      <div className="tarea-header">
        <div className="tarea-izquierda">
          <input
            type="checkbox"
            className="tarea-checkbox"
            checked={completada}
            onChange={() => toggleTarea(id)}
          />
          <h3
            className={`tarea-titulo ${completada ? "titulo-tachado" : ""}`}
            onClick={() => navigate(`/tarea/${id}`)}
          >
            {titulo}
          </h3>
        </div>
        <span className={`tarea-estado ${completada ? "estado-completada" : "estado-pendiente"}`}>
          {completada ? "Completada" : "Pendiente"}
        </span>
      </div>
      <div className="tarea-info">
        <span className="tarea-materia"> {materia}</span>
        <span className="tarea-fecha"> {fecha}</span>
      </div>
    </div>
  );
}

export default TareaCard;