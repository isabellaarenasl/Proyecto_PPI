import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function Login() {
    const [modoRegistro, setModoRegistro] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [nombre, setNombre] = useState('')
    const [materia, setMateria] = useState('')
    const [error, setError] = useState('')
    const [mensaje, setMensaje] = useState('')

    const handleGoogleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
        })
    }

    const handleEmailLogin = async (e) => {
        e.preventDefault()
        setError('')
        setMensaje('')
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })
        if (error) {
            setError('Correo o contraseña incorrectos')
        }
    }

    const handleRegistro = async (e) => {
        e.preventDefault()
        setError('')
        setMensaje('')
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    nombre: nombre,
                    materia: materia,
                    rol: 'profesor',
                },
            },
        })
        if (error) {
            setError(error.message)
        } else {
            setMensaje('Cuenta creada correctamente. Ya puedes iniciar sesión.')
            setModoRegistro(false)
        }
    }

    return (
        <div className="login-background d-flex justify-content-center align-items-center vh-100">
            <div className="login-card p-4">
                <img src="/logo.png" alt="Conéctate Candelaria" className="login-logo mb-3" />
                <h3 className="text-center text-white mb-4">Conéctate Candelaria</h3>

                <form onSubmit={modoRegistro ? handleRegistro : handleEmailLogin}>
                    {modoRegistro && (
                        <>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nombre completo"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Materia que dicta (o tu rol en la institución)"
                                    value={materia}
                                    onChange={(e) => setMateria(e.target.value)}
                                    required
                                />
                            </div>
                        </>
                    )}

                    <div className="mb-3">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <p className="text-danger small">{error}</p>}
                    {mensaje && <p className="text-success small">{mensaje}</p>}

                    <button type="submit" className="btn btn-light w-100 mb-3">
                        {modoRegistro ? 'Registrarse' : 'Iniciar sesión'}
                    </button>
                </form>

                <div className="text-center text-white mb-3">o</div>

                <button onClick={handleGoogleLogin} type="button" className="btn btn-outline-light w-100 mb-3">
                    Iniciar sesión con Google
                </button>

                <p className="text-center text-white small mb-0">
                    {modoRegistro ? '¿Ya tienes cuenta?' : '¿Eres nuevo?'}{' '}
                    <button
                        type="button"
                        className="btn btn-link btn-sm text-white p-0"
                        onClick={() => {
                            setModoRegistro(!modoRegistro)
                            setError('')
                            setMensaje('')
                        }}
                    >
                        {modoRegistro ? 'Inicia sesión' : 'Regístrate'}
                    </button>
                </p>
            </div>
        </div>
    )
}

export default Login