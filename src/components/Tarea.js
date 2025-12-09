export default function Tarea({texto, prioridad, creador}){
    return(
        <div>
            <p>texto : {texto}</p>
            <p>creador : {creador}</p>
            {prioridad > 3 ? (
                <p>prioridad alta</p>
            ):(
                <p>prioridad baja</p>
            )}
        </div>
    )

}