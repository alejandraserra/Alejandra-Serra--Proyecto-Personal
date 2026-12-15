# UNLOOP

La portada conserva la pregunta de UNLOOP y el botón **Encuentra tu próximo loop**; la encuesta ocupa el segundo scroll. El resto de la portada resume el proyecto y abre páginas propias desde el menú: Descubre, Cómo funciona, Sobre el proyecto, Novedades y Estudio UNLOOP. Las rutas y géneros se explican con más detalle en Descubre.

Landing page y encuesta musical para explorar nuevas canciones a partir de los gustos de cada persona.

Consulta las [fichas del loop por sección](FICHAS-LOOP.md) para ver qué decide Alejandra, qué resuelve Codex y cómo se verifica cada scroll.

## Estructura del repositorio

| Carpeta o archivo | Qué contiene |
|---|---|
| `index.html`, `descubre.html`, `metodo.html`, `nosotros.html`, `novedades.html`, `estudio.html` | Las páginas de la web |
| `css/` | Estilos de las páginas |
| `javascript/` | Funcionamiento de la web: encuestas, Spotify, menú, estudio y configuración (`config.js`) |
| `assets/` | Logo e imágenes |
| `unloop-preview/` | Vista independiente de la nueva portada |
| `CONTEXT.md`, `INSTRUCTIONS.md`, `SOUL.md`, `LOG.md`, `FICHAS-LOOP.md` | Fichas del proyecto |

## Activar la conexión con Spotify

1. Crea una aplicación en [Spotify for Developers](https://developer.spotify.com/dashboard).
2. Añade como Redirect URI exacta: `https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/`.
3. Copia el Client ID público en `javascript/config.js`, en `spotifyClientId`. No hace falta copiar un Client Secret; el sitio usa OAuth PKCE desde el navegador.
4. Abre la web desde GitHub Pages y pulsa **Inicia sesión → Conectar con Spotify**.

La conexión usa OAuth PKCE y solicita acceso al perfil y playlists, además de permiso para crear playlists y añadir canciones. En el selector de la encuesta se puede elegir una playlist existente o crear una lista privada nueva. La sesión se conserva en el navegador; el token de Spotify no se guarda en GitHub. En el plan Personal/de desarrollo el titular necesita Spotify Premium y puede permitir hasta cinco cuentas de prueba en User Management; añade allí a tu profesor si va a probar la conexión.

Las canciones y álbumes sugeridos se buscan en el catálogo de Spotify usando las respuestas de artistas, género, idioma, mood y nivel de descubrimiento. La encuesta requiere conectar Spotify para generar el resultado; los reproductores incrustados y enlaces mantienen la escucha en Spotify. UNLOOP guarda localmente las respuestas de las encuestas guardadas y las usa como punto de partida para crear nuevos loops, novedades y conciertos; no analiza el historial de escucha.

## Activar el acceso de cuentas

La pantalla permite entrar con un enlace enviado al correo o con Google, Apple e Instagram. Para activar estos métodos, crea un proyecto de [Supabase](https://supabase.com/dashboard), activa correo y Google/Apple en Authentication, y configura Instagram como proveedor OAuth personalizado si Meta permite ese uso para la cuenta. Añade la URL pública de UNLOOP a los redirects permitidos de Supabase. Cada persona debe autorizar su acceso; no hay cuentas de demostración precargadas.

En `javascript/config.js`, rellena `supabaseUrl` y `supabaseAnonKey`. Habilita Google y Apple en Authentication → Sign In / Providers de Supabase. En las consolas de Google y Apple registra como callback `https://<ref-del-proyecto>.supabase.co/auth/v1/callback`; en la configuración de URL de Supabase permite la dirección de GitHub Pages de UNLOOP. Copia los identificadores y secretos de proveedor solo en los paneles de Supabase y Google/Apple. La clave `anon`/public se puede usar en el navegador; nunca publiques una `service_role` ni secretos.

Los métodos de correo y redes identifican a la persona en UNLOOP; conectar Spotify sigue siendo un permiso separado, necesario para guardar playlists. La memoria de preferencias se queda en el navegador y los loops se guardan también en la cuenta de Spotify elegida.

## Activar conciertos

La búsqueda de conciertos usa Ticketmaster Discovery API. Hace falta una API key y añadirla a `ticketmasterApiKey` en `javascript/config.js`. Esa clave queda visible en el JavaScript público de GitHub Pages; para una publicación abierta conviene mover la petición a un pequeño servicio backend.

La página de novedades consulta lanzamientos de artistas guardados en loops y permite buscar conciertos por ciudad si se configura Ticketmaster. El estudio permite reordenar canciones de una playlist y crear una nueva playlist privada; las transiciones de audio se terminan desde la función Mix de Spotify, en cuentas elegibles.

## Desarrollo

Spotify no acepta `file://` como origen de OAuth: hay que probar la conexión desde la dirección HTTPS que esté registrada en la aplicación de Spotify. La página funciona con HTML, CSS y JavaScript sin paquetes adicionales.


Al completar la encuesta, UNLOOP propone canciones, álbumes y artistas del catálogo de Spotify a partir de las respuestas y muestra portadas con reproductores incrustados. Para generar recomendaciones y guardar listas se requiere conectar una cuenta y configurar el Client ID.

La interfaz incluye selector de idioma español/inglés y la encuesta principal avanza con Enter. En «Descubre a tu manera», Familiar Territory, Crossover y Out of Comfort abren mini encuestas independientes con nuevas recomendaciones, fragmentos disponibles y opción de guardarlas en Spotify.

Las canciones se muestran como portadas en arco y se enlazan con Spotify. Las páginas «Descubre», «Cómo funciona», «Sobre el proyecto», «Novedades» y «Estudio UNLOOP» amplían la información que la portada solo resume. El estudio reordena pistas y crea una playlist para llevarla a Mix en Spotify; no mezcla ni modifica el audio dentro de UNLOOP.

La portada deja solo el inicio y la encuesta. El menú hamburguesa abre destinos en columnas y hay una barra fija bajo la cabecera para navegar. El acceso con Apple ID es para la cuenta; conectar Apple Music al catálogo requiere una integración MusicKit y una credencial de desarrollador aparte.
