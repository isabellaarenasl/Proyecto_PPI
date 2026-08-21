import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

function Navbar() {
    const handleLogout = async () => {
        await supabase.auth.signOut()
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark navbar-gradient">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">Conéctate Candelaria</Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Inicio</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/publicaciones">Publicaciones</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/mensajes">Mensajes</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/perfil">Perfil</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/notificaciones">Notificaciones</Link>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link btn btn-link" onClick={handleLogout}>Cerrar sesión</button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar