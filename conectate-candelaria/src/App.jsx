import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { supabase } from './lib/supabaseClient'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Inicio from './pages/Inicio'
import Publicaciones from './pages/Publicaciones'
import Mensajes from './pages/Mensajes'
import Perfil from './pages/Perfil'
import Notificaciones from './pages/Notificaciones'

function App() {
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

  if (!session) {
    return <Login />
  }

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