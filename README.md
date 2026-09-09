# Conéctate Candelaria

Aplicación web para facilitar la comunicación entre estudiantes y profesores de la institución educativa Candelaria. El proyecto ofrece una vista para estudiantes y un espacio autenticado para profesores, con publicaciones, mensajes, notificaciones y perfil de usuario.

## Tecnologías usadas

- React 19
- Vite
- Supabase Auth
- React Router DOM
- Bootstrap 5
- JavaScript (ES Modules)

## Requisitos previos

- Node.js 18 o una versión posterior
- npm
- Un proyecto de Supabase configurado

## Instalación y ejecución

Desde la raíz del repositorio, ejecuta:

```bash
git clone <URL_DEL_REPOSITORIO>
cd conectate-candelaria/conectate-candelaria
npm install
npm run dev
```

Después, abre en el navegador la dirección que muestre Vite, normalmente `http://localhost:5173`.

### Otros comandos disponibles

```bash
npm run build    # Genera la versión de producción
npm run preview  # Previsualiza la compilación de producción
npm run lint     # Revisa el código con ESLint
```

## Variables de entorno

Crea un archivo `.env` dentro de `conectate-candelaria/` con las credenciales públicas de tu proyecto de Supabase:

```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_publica_de_supabase
```

No incluyas valores reales en el README ni subas el archivo `.env` al repositorio. Para que el inicio de sesión con Google funcione, también debes habilitar el proveedor Google en la configuración de autenticación de Supabase.

## Funcionalidades

- [x] Selección del tipo de usuario: estudiante o profesor
- [x] Vista de estudiante sin inicio de sesión
- [x] Registro de profesores mediante correo y contraseña
- [x] Inicio de sesión mediante correo y contraseña
- [x] Inicio de sesión con Google mediante Supabase Auth
- [x] Navegación autenticada entre inicio, publicaciones, mensajes, perfil y notificaciones
- [x] Persistencia y escucha de la sesión mediante Supabase Auth

## Estructura del proyecto

```text
conectate-candelaria/
├── public/                 # Recursos públicos, logo y documentos
├── src/
│   ├── components/         # Componentes reutilizables y autenticación
│   ├── lib/                # Cliente de conexión con Supabase
│   ├── pages/              # Vistas principales de la aplicación
│   ├── App.jsx             # Rutas y control de sesión y roles
│   ├── App.css             # Estilos de la aplicación
│   └── main.jsx            # Punto de entrada de React
├── .env                    # Variables locales de entorno
├── package.json            # Scripts y dependencias
└── vite.config.js          # Configuración de Vite
```

## Rutas principales

- `/` - Inicio
- `/publicaciones` - Publicaciones
- `/mensajes` - Mensajes
- `/perfil` - Perfil
- `/notificaciones` - Notificaciones

## Capturas de pantalla

Pendientes de agregar.

## Autores

Equipo de desarrollo de **Conéctate Candelaria**. isabella Arenas Lopez 
 
## Licencia

Proyecto académico. No se ha definido una licencia de distribución.
