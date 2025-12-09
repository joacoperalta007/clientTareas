"use client"

export default function NuevaTarea({ onChangeTarea, onClickCrearTarea, onChangePrioridad }) {
    return (
        <div>

            <h2> Crear nueva tarea </h2>

            <input
                type="text"
                placeholder="texto a agregar"
                onChange={onChangeTarea}
            />

            <input
                type="number"
                placeholder="nivel de prioridad del 1 al 5"
                onChange={onChangePrioridad}
            />

            <button onClick={onClickCrearTarea}>Crear tarea</button>
        </div>
    )


}