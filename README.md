# UNLOOP · Break the listening loop

Web de descubrimiento musical para salir del bucle de escuchar siempre lo mismo.

**Web:** https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/

## Qué hace

- **Entrada**: las bolas de colores se quedan detrás mientras eliges cómo entrar: registrándote con email y contraseña, iniciando sesión (también desde otro dispositivo, porque la cuenta se comprueba en la hoja de Google) o como anónimo (no se guarda nada y las recomendaciones son menos exactas). Al entrar, las bolas desaparecen.
- **Inicio**: al bajar, el título se aleja y la onda crece. «Qué es UNLOOP», Unloop-it y Tocadiscos se mueven con el scroll. «Cómo funciona» es una escena fija en la que un vinilo gira con el scroll (también se puede girar arrastrándolo) y de él salen tu bucle, los tres niveles y tus artistas.
- **Unloop-it** (las encuestas): encuesta de descubrimiento (5 pasos: artistas, géneros, energía, idioma y distancia), «¿Cuánto repites?» (índice de bucle) y «¿Qué te apetece hoy?» (playlist según tu mood).
- **Resultados**: los artistas colocados sobre la onda, de lo más cercano a lo más lejano, en tres niveles: Familiar Territory, Crossover y Out of Comfort.
- **Tocadiscos** (los platos salen lo primero, la lista de canciones debajo): dos platos (A y B) y una mesa de mezclas, con una guía de tres pasos (elige, pon a sonar, mezcla). En el modo sencillo cada plato tiene su canción, brazo, barra de avance, «Poner» e «Inicio»; la mesa tiene crossfader, «Mezclar al otro plato» y Auto DJ; debajo de los platos están los efectos y los vinilos. «Más controles» añade ecualizador y filtro por plato, bucle, memorias, igualar y velocidad. Además: pads, caja de ritmos y grabación de la mezcla.
- **Descubre**, con cuatro pestañas:
  - **Novedades**: una caja de discos con los últimos lanzamientos de tus artistas y de los que sigas. Se pasan arrastrando, con las flechas o pulsando; al escuchar uno, el vinilo sale de la funda y gira. Debajo se elige un artista y salen sus conciertos (Songkick, Bandsintown y Ticketmaster), noticias y vídeos.
  - **Artistas**: los siete artistas de la semana en paneles que se abren; un mapa con los 155 artistas del catálogo que se arrastra en todas direcciones, con buscador, géneros y niveles; y «Sorpréndeme», tres rodillos que sacan un artista de cada nivel.
  - **Géneros**: el disco de géneros (el elegido en el centro y el resto en tres surcos según lo cerca o lejos que suena; se gira arrastrándolo) y al lado los artistas del género en su caja de discos.
  - **Mi lista**: tus canciones guardadas en una caja de discos y «¿Te la quedas?», cartas que se deslizan a la derecha para guardar o a la izquierda para pasar.
  - Todas las canciones se pueden escuchar ahí mismo (30 segundos), guardar, abrir en Spotify o llevar al tocadiscos.
- **Fotos y portadas**: las fotos de artistas salen de Deezer o Wikipedia y, si no hay ninguna, de la portada de su canción más conocida; se muestran en duotono con los colores de UNLOOP. Cada canción lleva su portada (catálogo de Apple Music), en un solo color de la paleta en las listas del tocadiscos.
- **Sobre UNLOOP**: cuatro escenas que se mueven con el scroll y se pueden tocar. La pregunta se enciende palabra a palabra; los 2.249 artistas del historial son puntos que se apartan con el cursor y acaban dibujando el bucle; una bola se arrastra por la onda para ver artistas cada vez más lejanos; y al final el bucle se abre. Desde ahí se llega a la investigación (con los cinco referentes) y a las preguntas frecuentes.

## Dispositivos

Las tarjetas se inclinan siguiendo el cursor, las cifras cuentan hacia arriba al aparecer y las capturas de los referentes se amplían al pulsarlas. Todo el movimiento se desactiva si el dispositivo pide reducirlo.

La web se adapta a móvil, tableta (iPad en vertical y horizontal), portátil y pantallas grandes, y se reorganiza al estrechar la ventana. Revisada de 320 a 1920 píxeles de ancho. Las páginas no se desplazan de lado; las canciones y los lanzamientos van en carrusel con flechas. Los bloques aparecen con una animación suave al bajar (sin animación si el dispositivo pide reducir el movimiento).

## Estructura del repositorio

| Carpeta o archivo | Qué contiene |
|---|---|
| `index.html` | La web: todas las pantallas |
| `css/unloop.css` | Estilos |
| `css/figma-alignment.css` | Ajustes visuales de la portada y la entrada según la memoria de Figma |
| `javascript/unloop.js` | Funcionamiento: encuestas, resultados, tocadiscos, novedades y registro |
| `assets/` | Logo y, en `assets/referentes/`, las imágenes de los cinco referentes (sacadas del Figma) |
| `google-sheets/` | Script para reunir los datos de todos los usuarios en una hoja de Google Sheets (Excel compartido) y cómo conectarlo |
| `CONTEXT.md` | De qué va el proyecto y qué está decidido |
| `INSTRUCTIONS.md` | Lo que se pidió en cada paso y cuándo se daba por bueno |
| `SOUL.md` | Cómo tiene que trabajar la IA conmigo |
| `LOG.md` | Registro de los cambios y de lo aprendido |

## Spotify

La web no inicia sesión con Spotify: en modo de prueba Spotify solo deja entrar a 5 cuentas, así que se quitó también del código. Cada canción y artista tiene su enlace para abrirlo en Spotify, y el historial descargado de Spotify, Apple Music o Amazon Music se puede subir en «Sube tu historial», donde el archivo se lee en el navegador. Si la persona tiene cuenta, solo se guardan sus 15 artistas más escuchados.

## Excel compartido

Los datos de cada usuario registrado se reúnen en una hoja de Google Sheets, que se descarga como Excel. La web usa los recuentos anónimos de esa hoja para mejorar las recomendaciones. Los pasos para conectarla están en [google-sheets/README.md](google-sheets/README.md).

## Grafismo

- Fondo negro `#000`, grises `#1F1D1D` y `#302F2F`.
- Colores: naranja `#FF7D00`, amarillo `#EEC800`, rosa `#FF0EB8`, lila `#A43BF1`, azul `#2037DC`.
- Tipografías: Archivo Black (títulos) y TikTok Sans (texto).

Proyecto de clase de Diseño Gráfico · Elisava · 2026
