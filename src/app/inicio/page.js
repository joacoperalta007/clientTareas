"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"


export default function inicioPage() {
    const [username, setUsername] = useState("")
    const [alumnoId, setAlumnoId] = useState("")
    const [error, setError] = useState("")
    const router = useRouter()

    
    const irATareas=() => {
        if(username.length <= 3 ) { 
            setError("error, si o si mas de 3 caracteres")
            return;
        } 
        
        setError("")
        router.push(`/tareas?username=${username}&alumnoId=${alumnoId}`)
    }

    return (
        <main>
            <h1>Sistemas de tareas colaborativas</h1>

            <input 

                style={{display:"block", margin:"10px"}}
                type="text"
                placeholder="ingresa tu nombre"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            {error && <p>{error}</p>}




            <input
                style={{display:"block", margin:"10px"}}
                type="text"
                placeholder="ingresa tu ID"
                value={alumnoId}
                onChange={(e) => setAlumnoId(e.target.value)}
            />




            <button onClick={irATareas}>Ir a tareas</button>
        </main>
    )
}