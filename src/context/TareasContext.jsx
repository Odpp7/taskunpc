import { createContext, useContext, useEffect, useState } from "react";
import { tareasIniciales } from "../data/tareas";

const TareasContext = createContext();

export function TareasProvider({ children }) {
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem("taskunpc-tareas");
    return guardadas ? JSON.parse(guardadas) : tareasIniciales;
  });

  useEffect(() => {
    localStorage.setItem("taskunpc-tareas", JSON.stringify(tareas));
  }, [tareas]);

  function agregarTarea(nuevaTarea) {
    const tarea = {
      ...nuevaTarea,
      id: Date.now(),
      completada: false,
    };
    setTareas((prev) => [tarea, ...prev]);
  }

  function toggleTarea(id) {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  }

  function eliminarTarea(id) {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <TareasContext.Provider value={{ tareas, agregarTarea, toggleTarea, eliminarTarea }}>
      {children}
    </TareasContext.Provider>
  );
}

export function useTareas() {
  return useContext(TareasContext);
}