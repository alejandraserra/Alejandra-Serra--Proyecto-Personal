# UNLOOP · Break the listening loop

Web de descubrimiento musical para salir del bucle de escuchar siempre lo mismo.

**Web:** https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/

## Qué hace

- **Entrada**: las bolas de colores se quedan detrás mientras eliges cómo entrar: con Spotify, registrándote con email y contraseña, iniciando sesión (también desde otro dispositivo, porque la cuenta se comprueba en la hoja de Google) o como anónimo (no se guarda nada y las recomendaciones son menos exactas). Al entrar, las bolas desaparecen.
- **Inicio**: al bajar, el título se aleja y la onda crece. «Cómo funciona» es una escena fija en la que un vinilo gira con el scroll (también se puede girar arrastrándolo) y de él salen tu bucle, los tres niveles y tus artistas.
- **Unloop-it** (las encuestas): encuesta de descubrimiento (5 pasos: artistas, géneros, energía, idioma y distancia), «¿Cuánto repites?» (índice de bucle) y «¿Qué te apetece hoy?» (playlist según tu mood).
- **Resultados**: tu bucle en el centro de un mapa y artistas en tres niveles: Familiar Territory, Crossover y Out of Comfort.
- **Tocadiscos** (los platos salen lo primero, la lista de canciones debajo): dos platos (A y B) y una mesa de mezclas, con una guía de tres pasos (elige, pon a sonar, mezcla). En el modo sencillo cada plato tiene su canción, brazo, barra de avance, «Poner» e «Inicio»; la mesa tiene crossfader, «Mezclar al otro plato» y Auto DJ; debajo de los platos están los efectos y los vinilos. «Más controles» añade ecualizador y filtro por plato, bucle, memorias, igualar y velocidad. Además: pads, caja de ritmos y grabación de la mezcla.
- **Descubre**, con cuatro pestañas:
  - **Novedades**: tus artistas y los que decidas seguir. De cada lanzamiento sale su canción más reciente: se escucha ahí mismo, se abre en Spotify o Apple Music o se lleva al tocadiscos. También conciertos (Songkick, Bandsintown y Ticketmaster) y noticias y vídeos nuevos.
- **Fotos y portadas**: las fotos de artistas salen de Deezer o Wikipedia y, si no hay ninguna, de la portada de su canción más conocida; se muestran en duotono con los colores de UNLOOP. Cada canción lleva su portada (catálogo de Apple Music), en un solo color de la paleta en las listas del tocadiscos.
  - **Artistas, Géneros y Mi lista**: artista del día, catálogo de unos 140 artistas, disco de géneros (el elegido en el centro y el resto en tres surcos según lo cerca o lejos que suena; se gira arrastrándolo) y Mi lista.
- **Sobre UNLOOP**: la idea del proyecto, la investigación (con los cinco referentes) y preguntas frecuentes.

## Dispositivos

Las tarjetas se inclinan siguiendo el cursor, las cifras cuentan hacia arriba al aparecer y las capturas de los referentes se amplían al pulsarlas. Todo el movimiento se desactiva si el dispositivo pide reducirlo.

La web se adapta a móvil, tableta (iPad en vertical y horizontal), portátil y pantallas grandes, y se reorganiza al estrechar la ventana. Revisada de 320 a 1920 píxeles de ancho. No hay que desplazarse de lado en ninguna página: las tarjetas van en cuadrícula y los bloques aparecen con una animación suave al bajar (sin animación si el dispositivo pide reducir el movimiento).

## Estructura del repositorio

| Carpeta o archivo | Qué contiene |
|---|---|
| `index.html` | La web: todas las pantallas |
| `css/unloop.css` | Estilos |
| `css/figma-alignment.css` | Ajustes visuales de la portada y la entrada según la memoria de Figma |
| `javascript/unloop.js` | Funcionamiento: encuestas, resultados, tocadiscos, novedades y conexión con Spotify |
| `assets/` | Logo, icono de Spotify y, en `assets/referentes/`, las imágenes de los cinco referentes (sacadas del Figma) |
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
