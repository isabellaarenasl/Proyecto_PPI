const publicacionesEjemplo = [
    {
        id: 1,
        profesor: 'Prof. Andrea Gómez',
        materia: 'Matemáticas',
        fecha: '2026-08-20',
        contenido: 'Recuerden traer la guía de ejercicios de fracciones para la próxima clase.',
        imagen: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600',
    },
    {
        id: 2,
        profesor: 'Prof. Carlos Ruiz',
        materia: 'Ciencias Naturales',
        fecha: '2026-08-22',
        contenido: 'La salida de campo se reprograma para el próximo martes. Traer permiso firmado.',
        imagen: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600',
    },
    {
        id: 3,
        profesor: 'Prof. Laura Torres',
        materia: 'Español',
        fecha: '2026-08-24',
        contenido: 'Ya están publicadas las notas del segundo corte en la plataforma institucional.',
        imagen: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600',
    },
]

function Inicio({ onIrA }) {
    return (
        <div className="d-flex flex-column min-vh-100">
            <div className="container flex-grow-1 py-4">
                <h1 className="mb-1">Inicio</h1>
                <p className="text-muted mb-4">Últimas publicaciones de tus profesores</p>

                {/* Accesos rápidos */}
                <div className="row g-3 mb-4">
                    <div className="col-6 col-md-4">
                        <button
                            className="btn w-100 py-3 text-white navbar-gradient border-0"
                            onClick={() => onIrA && onIrA('publicaciones')}
                        >
                            📄 Ver publicaciones
                        </button>
                    </div>
                    <div className="col-6 col-md-4">
                        <button
                            className="btn w-100 py-3 text-white navbar-gradient border-0"
                            onClick={() => onIrA && onIrA('publicaciones')}
                        >
                            🔍 Buscar por fecha
                        </button>
                    </div>
                    <div className="col-6 col-md-4">
                        <button
                            className="btn w-100 py-3 text-white navbar-gradient border-0"
                            onClick={() => onIrA && onIrA('mensajes')}
                        >
                            ✉️ Enviar mensaje
                        </button>
                    </div>
                </div>

                {/* Publicaciones */}
                {publicacionesEjemplo.map((pub) => (
                    <div key={pub.id} className="card mb-3 shadow-sm overflow-hidden">
                        <img src={pub.imagen} alt={pub.materia} className="card-img-top" style={{ maxHeight: '220px', objectFit: 'cover' }} />
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                                <div>
                                    <h5 className="card-title mb-0">{pub.profesor}</h5>
                                    <small className="text-muted">{pub.materia}</small>
                                </div>
                                <small className="text-muted">{pub.fecha}</small>
                            </div>
                            <p className="card-text mb-0">{pub.contenido}</p>
                        </div>
                    </div>
                ))}

                <p className="text-muted small mt-4">
                    Estas publicaciones e imágenes son de ejemplo. El siguiente paso es
                    conectar esta sección con las publicaciones reales guardadas en Supabase.
                </p>
            </div>

            <footer className="navbar-gradient text-white text-center py-3 mt-auto">
                <small>Conéctate Candelaria &copy; 2026 — Institución Educativa Candelaria</small>
            </footer>
        </div>
    )
}

export default Inicio