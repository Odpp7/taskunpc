import { useParams, useNavigate } from "react-router-dom";
import { useTareas } from "../context/TareasContext";
import "./DetalleTarea.css";

function DetalleTarea() {
  const { id } = useParams();
  const { tareas, toggleTarea, eliminarTarea } = useTareas();
  const navigate = useNavigate();

  const tarea = tareas.find((t) => t.id === Number(id));

  if (!tarea) {
    return (
      <div className="detalle-container">
        <div className="detalle-card">
          <p>Tarea no encontrada.</p>
          <button className="btn-volver" onClick={() => navigate("/")}>
            ← Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  function handleEliminar() {
    if (confirm("¿Seguro que quieres eliminar esta tarea?")) {
      eliminarTarea(tarea.id);
      navigate("/");
    }
  }

  return (
    <div className="detalle-container">
      <div className="detalle-card">
        <div className="detalle-header">
          <button className="btn-volver" onClick={() => navigate("/")}>
            ← Volver
          </button>
          <span className={`tarea-estado ${tarea.completada ? "estado-completada" : "estado-pendiente"}`}>
            {tarea.completada ? " Completada" : "Pendiente"}
          </span>
        </div>

        <h2 className={`detalle-titulo ${tarea.completada ? "titulo-tachado" : ""}`}>
          {tarea.titulo}
        </h2>

        <div className="detalle-info">
          <div className="detalle-campo">
            <span className="campo-label"> Materia</span>
            <span className="campo-valor">{tarea.materia}</span>
          </div>
          <div className="detalle-campo">
            <span className="campo-label"> Fecha límite</span>
            <span className="campo-valor">{tarea.fecha}</span>
          </div>
          <div className="detalle-campo">
            <span className="campo-label"> Estado</span>
            <span className="campo-valor">
              {tarea.completada ? "Completada" : "Pendiente"}
            </span>
          </div>
        </div>

        <div className="detalle-acciones">
          <button
            className="btn-toggle"
            onClick={() => toggleTarea(tarea.id)}
          >
            {tarea.completada ? "↩ Marcar como pendiente" : "✓ Marcar como completada"}
          </button>
          <button className="btn-eliminar" onClick={handleEliminar}>
            🗑 Eliminar tarea
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetalleTarea;