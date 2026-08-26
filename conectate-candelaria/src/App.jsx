import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { supabase } from './lib/supabaseClient'
import SeleccionRol from './components/SeleccionRol'
import VistaEstudiante from './pages/VistaEstudiante'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Inicio from './pages/Inicio'
import Publicaciones from './pages/Publicaciones'
import Mensajes from './pages/Mensajes'
import Perfil from './pages/Perfil'
import Notificaciones from './pages/Notificaciones'

function App() {
  const [rol, setRol] = useState(null)
  const [session, setSession] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setCargando(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  if (cargando) {
    return <div>Cargando...</div>
  }

  // Todavía no ha elegido si es estudiante o profesor
  if (!rol) {
    return <SeleccionRol onSeleccionar={setRol} />
  }

  // Eligió estudiante: vista limitada, sin necesidad de iniciar sesión
  if (rol === 'estudiante') {
    return <VistaEstudiante onVolver={() => setRol(null)} />
  }

  // Eligió profesor, pero aún no ha iniciado sesión
  if (rol === 'profesor' && !session) {
    return <Login />
  }

  // Profesor con sesión iniciada: acceso completo
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/publicaciones" element={<Publicaciones />} />
        <Route path="/mensajes" element={<Mensajes />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/notificaciones" element={<Notificaciones />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App