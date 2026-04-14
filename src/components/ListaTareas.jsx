import { tareasIniciales } from "../data/tareas";
import TareaCard from "./TareaCard";
import "./ListaTareas.css";

function ListaTareas() {
  return (
    <div className="lista-container">
      {tareasIniciales.map((tarea) => (
        <TareaCard key={tarea.id} {...tarea} />
      ))}
    </div>
  );
}

export default ListaTareas;