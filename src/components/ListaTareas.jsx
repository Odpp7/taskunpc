import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTareas } from "../context/TareasContext";
import TareaCard from "./TareaCard";
import "./ListaTareas.css";

const FILTROS = ["todas", "pendientes", "completadas"];

function ListaTareas() {
  const { tareas } = useTareas();
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState("todas");

  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === "pendientes") return !t.completada;
    if (filtro === "completadas") return t.completada;
    return true;
  });

  return (
    <div className="lista-container">
      <div className="lista-toolbar">
        <div className="filtros">
          {FILTROS.map((f) => (
            <button
              key={f}
              className={`filtro-btn ${filtro === f ? "activo" : ""}`}
              onClick={() => setFiltro(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <button className="btn-nueva" onClick={() => navigate("/nueva")}>
          + Nueva tarea
        </button>
      </div>

      {tareasFiltradas.length === 0 ? (
        <div className="lista-vacia">
          <div className="lista-vacia-icon">📭</div>
          <p>No hay tareas {filtro !== "todas" ? filtro : "registradas"}.</p>
        </div>
      ) : (
        tareasFiltradas.map((tarea) => (
          <TareaCard key={tarea.id} {...tarea} />
        ))
      )}
    </div>
  );
}

export default ListaTareas;