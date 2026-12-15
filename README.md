# UNLOOP · Break the listening loop

Web de descubrimiento musical para salir del bucle de escuchar siempre lo mismo.

**Web:** https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/

Consulta las [fichas del loop por sección](FICHAS-LOOP.md) para ver qué decide Alejandra, qué resuelve la IA y cómo se verifica cada parte.

## Qué hace

- **Entrada**: bolas de colores que llenan la pantalla y desaparecen. Se entra con Spotify, con una cuenta de email o como invitado (sin guardar nada).
- **Encuestas**: encuesta de descubrimiento (5 pasos: artistas, géneros, energía, idioma y distancia), «¿Cuánto repites?» (índice de bucle) y «¿Qué te apetece hoy?» (playlist según tu mood).
- **Resultados**: tu bucle en el centro de un mapa y artistas en tres niveles: Familiar Territory, Crossover y Out of Comfort.
- **Tocadiscos**: mezcla canciones de tus encuestas, tu mood, tu lista, una playlist tuya, al azar o cualquier canción que busques. Suenan fragmentos de 30 segundos, con mezcla entre canciones, scratch, velocidad y efectos.
- **Novedades**: tus artistas y los que decidas seguir, con sus últimos lanzamientos (con Spotify conectado), conciertos (Songkick, Bandsintown y Ticketmaster) y noticias y vídeos nuevos.
- **Explorar**: artista del día, catálogo de unos 140 artistas, mapa de géneros y Mi lista.
- **Sobre UNLOOP**: el proyecto, la investigación y preguntas frecuentes.

## Estructura del repositorio

| Carpeta o archivo | Qué contiene |
|---|---|
| `index.html` | La web: todas las pantallas |
| `css/unloop.css` | Estilos |
| `javascript/unloop.js` | Funcionamiento: encuestas, resultados, tocadiscos, novedades y conexión con Spotify |
| `assets/` | Logo e icono de Spotify |
| `CONTEXT.md`, `INSTRUCTIONS.md`, `SOUL.md`, `LOG.md`, `FICHAS-LOOP.md` | Fichas del proyecto |

## Spotify

El inicio de sesión con Spotify usa el Client ID de la app de Spotify for Developers (`SPOTIFY_CLIENT_ID` en `javascript/unloop.js`) y OAuth PKCE, sin Client Secret. En el panel de la app de Spotify hay que añadir esta Redirect URI exacta:

```
https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/
```

La app está en modo desarrollo: solo pueden entrar las cuentas añadidas en *User Management* (máximo 5).

## Grafismo

- Fondo negro `#000`, grises `#1F1D1D` y `#302F2F`.
- Colores: naranja `#FF7D00`, amarillo `#EEC800`, rosa `#FF0EB8`, lila `#A43BF1`, azul `#2037DC`.
- Tipografías: Archivo Black (títulos) y TikTok Sans (texto).

Proyecto de clase de Diseño Gráfico · Elisava · 2026
