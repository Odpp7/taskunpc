import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTareas } from "../context/TareasContext";
import "./NuevaTarea.css";

function NuevaTarea() {
  const { agregarTarea } = useTareas();
  const navigate = useNavigate();
  const [form, setForm] = useState({ titulo: "", materia: "", fecha: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.titulo || !form.materia || !form.fecha) {
      setError("Por favor completa todos los campos.");
      return;
    }
    agregarTarea(form);
    navigate("/");
  }

  return (
    <div className="nueva-container">
      <div className="nueva-card">
        <div className="nueva-header">
          <button className="btn-volver" onClick={() => navigate("/")}>
            ← Volver
          </button>
          <h2>Nueva Tarea</h2>
        </div>

        {error && <p className="nueva-error">{error}</p>}

        <div className="nueva-form">
          <div className="form-grupo">
            <label>Título de la tarea</label>
            <input
              type="text"
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              placeholder="Ej: Parcial de Cálculo"
            />
          </div>

          <div className="form-grupo">
            <label>Materia</label>
            <input
              type="text"
              name="materia"
              value={form.materia}
              onChange={handleChange}
              placeholder="Ej: Matemáticas"
            />
          </div>

          <div className="form-grupo">
            <label>Fecha límite</label>
            <input
              type="date"
              name="fecha"
              value={form.fecha}
              onChange={handleChange}
            />
          </div>

          <div className="form-acciones">
            <button className="btn-cancelar" onClick={() => navigate("/")}>
              Cancelar
            </button>
            <button className="btn-guardar" onClick={handleSubmit}>
              Guardar tarea
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NuevaTarea;