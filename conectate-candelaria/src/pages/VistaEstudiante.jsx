import { useState } from 'react'
import Inicio from './Inicio'

function VistaEstudiante({ onVolver }) {
    const [seccion, setSeccion] = useState('inicio')
    const [fechaBusqueda, setFechaBusqueda] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [mensajeEnviado, setMensajeEnviado] = useState(false)

    const handleEnviarMensaje = (e) => {
        e.preventDefault()
        setMensajeEnviado(true)
        setMensaje('')
    }

    return (
        <div>
            <nav className="navbar navbar-dark navbar-gradient">
                <div className="container-fluid">
                    <span className="navbar-brand">Conéctate Candelaria — Estudiante</span>

                    <div>
                        <button
                            className={`btn btn-sm me-2 ${seccion === 'inicio' ? 'btn-light' : 'btn-outline-light'}`}
                            onClick={() => setSeccion('inicio')}
                        >
                            Inicio
                        </button>
                        <button
                            className={`btn btn-sm me-2 ${seccion === 'publicaciones' ? 'btn-light' : 'btn-outline-light'}`}
                            onClick={() => setSeccion('publicaciones')}
                        >
                            Publicaciones
                        </button>
                        <button
                            className={`btn btn-sm me-2 ${seccion === 'mensajes' ? 'btn-light' : 'btn-outline-light'}`}
                            onClick={() => setSeccion('mensajes')}
                        >
                            Mensajes
                        </button>
                        <button className="btn btn-outline-light btn-sm" onClick={onVolver}>
                            Volver
                        </button>
                    </div>
                </div>
            </nav>

            {seccion === 'inicio' && <Inicio onIrA={setSeccion} />}

            {seccion === 'publicaciones' && (
                <div className="container mt-4">
                    <h1>Publicaciones</h1>

                    <div className="mb-4" style={{ maxWidth: '300px' }}>
                        <label className="form-label">Buscar por fecha</label>
                        <input
                            type="date"
                            className="form-control"
                            value={fechaBusqueda}
                            onChange={(e) => setFechaBusqueda(e.target.value)}
                        />
                    </div>

                    <p>
                        Aquí se van a mostrar las publicaciones de los profesores
                        {fechaBusqueda ? ` filtradas por la fecha ${fechaBusqueda}` : ''}.
                        Esta sección está en construcción; falta conectarla con las
                        publicaciones guardadas en la base de datos.
                    </p>
                </div>
            )}

            {seccion === 'mensajes' && (
                <div className="container mt-4">
                    <h1>Mensajes a profesores</h1>

                    <form onSubmit={handleEnviarMensaje} style={{ maxWidth: '500px' }}>
                        <div className="mb-3">
                            <label className="form-label">Escribe tu mensaje</label>
                            <textarea
                                className="form-control"
                                rows="4"
                                value={mensaje}
                                onChange={(e) => setMensaje(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Enviar mensaje
                        </button>
                    </form>

                    {mensajeEnviado && (
                        <p className="text-success mt-3">
                            Mensaje enviado (por ahora esto es una simulación visual;
                            falta conectarlo con Supabase para que se guarde de verdad).
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}

export default VistaEstudiante