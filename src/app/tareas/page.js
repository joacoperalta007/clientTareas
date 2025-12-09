"use client"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { useSocket } from "@/hooks/useSocket"

import Tarea from "@/components/Tarea"
import NuevaTarea from "@/components/NuevaTarea"

export default function tareasPage() {
    const searchParams = useSearchParams()
    const username = searchParams.get("username")
    const alumnoId = searchParams.get("alumnoId")

    const [datosDeTarea, setDatosDeTarea] = useState("")
    const [unidoASala, setUnidoASala] = useState(false)
    const [historial, setHistorial] = useState([])
    const [numeroPrioridad, setNumeroPrioridad] = useState("")
    const [texto, setTexto] = useState("")
    const [tareasCompletadas, setTareasCompletadas] = useState(false)


    const { socket, isConnected } = useSocket("http://localhost:4000") //ESTE USO EN PARTICULAR.
    //PASO 2: RENOMBRAMOS isConnected A estaConectado PARA QUE SEA MAS FACIL DE COMPRENDER.
    const estaConectado = isConnected


    const unirseASala = () => {
        if (socket && alumnoId) {
            socket.emit("join_tareas", { alumnoId })
            console.log("enviando peticion para unirse a la sala: ", { alumnoId })
        } else {
            alert("Error no se puede unir a la sala, revisar conexion o alumnoId")
        }
    }

    useEffect(() => {
        if (!socket) return;

        socket.on("joined_OK_tareas", () => { //aca recibo el joinedOktareas y le voy a decir que me muestre por consola que se recibieron
            console.log("Unido OK, datos de tarea se recibieron correctamente")
            setDatosDeTarea(null)
            setUnidoASala(true)
            setHistorial([])
        })

        socket.on("nueva_tarea", (datosNuevaTarea) => {
            console.log("datos de nueva tarea recibidos", datosNuevaTarea)
            setDatosDeTarea(datosNuevaTarea)
            //ejercio 5: HISTORIAL
            setHistorial((listaAnterior) => {
                //creo una nueva lista, con la nueva tarea al principio seguida de las tareas anteriores
                const listaNueva = [datosNuevaTarea, ...listaAnterior]
                return listaNueva.slice(0, 5);
            })

        })

        socket.on("tareas_completas", (data) => {
            console.log("tareas completas", data)
            alert("las tareas llegaron a su maximo, volve a la pagina inicial para poder agregar mas")
            setTareasCompletadas(true)
            setDatosDeTarea(null)
            setUnidoASala(false)
        })

        return () => {
            socket.off("joined_OK_tareas")
            socket.off("nueva_tarea")
            socket.off("tareas_completas")
        }


    }, [socket])

    const crearTarea = () => {

        if (!socket || !unidoASala) {
            alert("o el socket no funciona o no estas unido a la sala")
            return;
        }

        const nPrioridad = parseInt(numeroPrioridad)

        if (nPrioridad < 1 || nPrioridad > 5) {
            alert("el numero de prioridad tiene que ser mayor que 1 y menor que 5")
            return;
        }

        if (texto.trim() === "") {
            alert("error, el texto no puede estar vacio")
            return;
        }




        socket.emit("crear_tarea", {
            creador: username,
            texto: texto,
            prioridad: nPrioridad
        })

        setTexto("")
        setNumeroPrioridad("")
    }




    return (
        <main>
            <h2>Bienvenido {username}, su Id es {alumnoId}</h2>
            <h2>sala de tareas</h2>

            {/*USAMOS RENDERIZADO CONDICIONAL (TERNARIO) PARA MOSTRAR EL ESTADO DEL SOCKET*/}
            <p>Estado del socket: {estaConectado ? "CONECTADO ✅" : "DESCONECTADO ❌"}</p>  {/*ESTE RENDERIZADO CONDICIONAL FUNCIONA COMO UN IF Y UN ELSE*/}

            {/*MOSTRAMOS EL BOTON SOLO SI UNIDO A SALA ES FALSO*/}

            {!unidoASala && !tareasCompletadas && (
                <button style={{ paddingBottom: "" }} onClick={unirseASala}
                    //DESHABILITA EL BOTON SI NO ESTAMOS CONECTADOS O NO HAY ID.
                    disabled={!estaConectado || !alumnoId} //EL || SIGNIFICA O
                >

                    Unirse a sala

                </button>
            )}

            {unidoASala && (
                <p>numero de sala : {alumnoId}</p>
            )}





            <div style={{ border: "solid white 1px" }}>
                {unidoASala && !tareasCompletadas && (

                    <NuevaTarea
                        //conectar la funcion para actualizar la pizarra del texto
                        onChangeTarea={(e) => setTexto(e.target.value)}
                        //conectar la funcion para actualizar la pizarra de la prioridad
                        onChangePrioridad={(e) => setNumeroPrioridad(e.target.value)}
                        //conectar la funcion crear tarea con el onClickTarea
                        onClickCrearTarea={crearTarea}
                    />
                )}

            </div>

            <div>
                {datosDeTarea && (

                    <Tarea
                        texto={datosDeTarea.texto}
                        prioridad={datosDeTarea.prioridad}
                        creador={datosDeTarea.creador}
                    />

                )}
            </div>

            {/*EJERCICIO 5: MOSTRAR HISTORIAL */}
            <div style={{ border: "solid red 2px" }}>
                {historial.length > 0 ? (
                    <ul>
                        {/*usamos el .map para poder mostrar cada tarea de la lista, que esta dentro de un array*/}
                        {historial.map((tarea, index) => (
                            <li key={index}>
                                {tarea.creador}
                                {tarea.texto}
                                {tarea.prioridad}
                            </li>
                        ))}
                    </ul>
                ) : (


                    <p>No hay tareas creadas</p>


                )}

            </div>



        </main>
    )
}