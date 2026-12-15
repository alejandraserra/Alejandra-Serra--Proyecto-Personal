# UNLOOP · Break the listening loop

Web de descubrimiento musical para salir del bucle de escuchar siempre lo mismo.

**Web:** https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/

## Qué hace

- **Entrada**: las bolas de colores se quedan detrás mientras eliges cómo entrar: conectar Spotify, subir tu historial de Apple Music o Amazon Music, registrarte o iniciar sesión con tu email, o entrar como anónimo (no se guarda nada y las recomendaciones son menos exactas). Al entrar, las bolas desaparecen.
- **Encuestas**: encuesta de descubrimiento (5 pasos: artistas, géneros, energía, idioma y distancia), «¿Cuánto repites?» (índice de bucle) y «¿Qué te apetece hoy?» (playlist según tu mood).
- **Resultados**: tu bucle en el centro de un mapa y artistas en tres niveles: Familiar Territory, Crossover y Out of Comfort.
- **Tocadiscos**: un pequeño estudio. Eliges canciones (de tus encuestas, tu mood, tu lista, una playlist, al azar o cualquier búsqueda), bajas el brazo sobre el disco para que suene y lo subes para pararlo. Se ve siempre el nombre de la canción. Tiene vinilos de colores, velocidad, scratch, mezcla entre dos canciones, seis efectos (Filtro, Eco, Corte, Graves, Sala y Teléfono), ocho pads para tocar encima, una caja de ritmos de 16 pasos y grabación de la mezcla para descargarla.
- **Novedades**: tus artistas y los que decidas seguir, con sus últimos lanzamientos (del catálogo de Apple Music, o de Spotify si lo conectas), conciertos (Songkick, Bandsintown y Ticketmaster) y noticias y vídeos nuevos.
- **Fotos de artistas**: salen del catálogo público de Deezer y se muestran en duotono con los colores de UNLOOP y una de sus bolas, para que encajen con la estética.
- **Explorar**: artista del día, catálogo de unos 140 artistas, mapa de géneros y Mi lista.
- **Sobre UNLOOP**: el proyecto, la investigación y preguntas frecuentes.

## Estructura del repositorio

| Carpeta o archivo | Qué contiene |
|---|---|
| `index.html` | La web: todas las pantallas |
| `css/unloop.css` | Estilos |
| `javascript/unloop.js` | Funcionamiento: encuestas, resultados, tocadiscos, novedades y conexión con Spotify |
| `assets/` | Logo e icono de Spotify |
| `google-sheets/` | Script para reunir los datos de todos los usuarios en una hoja de Google Sheets (Excel compartido) y cómo conectarlo |
| `CONTEXT.md`, `INSTRUCTIONS.md`, `SOUL.md`, `LOG.md` | Fichas del proyecto |

## Spotify

El inicio de sesión con Spotify usa el Client ID de la app de Spotify for Developers (`SPOTIFY_CLIENT_ID` en `javascript/unloop.js`) y OAuth PKCE, sin Client Secret. En el panel de la app de Spotify hay que añadir esta Redirect URI exacta:

```
https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/
```

La app está en modo desarrollo: la titular necesita Spotify Premium y solo pueden entrar las cuentas añadidas en *User Management* (máximo 5). Spotify ya no comparte el email de la cuenta, así que la web lo pide aparte (opcional).

Apple Music y Amazon Music no permiten que otras webs lean la cuenta de una persona: se usa el historial que cada servicio deja descargar, y la web lo lee en el navegador.

## Excel compartido

Los datos de cada usuario registrado se reúnen en una hoja de Google Sheets, que se descarga como Excel. La web usa los recuentos anónimos de esa hoja para mejorar las recomendaciones. Los pasos para conectarla están en [google-sheets/README.md](google-sheets/README.md).

## Grafismo

- Fondo negro `#000`, grises `#1F1D1D` y `#302F2F`.
- Colores: naranja `#FF7D00`, amarillo `#EEC800`, rosa `#FF0EB8`, lila `#A43BF1`, azul `#2037DC`.
- Tipografías: Archivo Black (títulos) y TikTok Sans (texto).

Proyecto de clase de Diseño Gráfico · Elisava · 2026
