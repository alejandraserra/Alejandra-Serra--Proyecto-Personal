<!--
CONTEXT.md · ¿De qué va mi proyecto y qué está decidido?
Es el mapa de tu proyecto, no su documentación: lo mínimo para que alguien que
no te conoce (persona o IA) entienda qué haces, con qué y qué está decidido.
-->

# CONTEXT · UNLOOP- TONA
Última actualización: 12/12/2026

## La pregunta
¿POR QUÉ TENIENDO ACCESO A TANTA DIVERSIDAD MUSICAL, SEGUIMOS ESCUCHANDO LO QUE YA CONOCEMOS?

## Los datos
- El historial personal de Spotify de Alejandra se utiliza como contexto del proyecto. Cada recomendación parte del perfil de la persona que inicia sesión.
- La encuesta guarda artistas y canciones de referencia, géneros, idiomas, moods y distancia de descubrimiento. También se guarda qué propuestas ha marcado la persona como conocidas.
- Las respuestas se almacenan por ID de cuenta en un registro privado. El Excel general exporta los usuarios y sus preferencias en hojas relacionadas. Utilizar una base de datos como registro operativo permite recuperar y actualizar el perfil en cada inicio de sesión.
- Conectar un servicio musical es opcional. La encuesta aporta los datos para generar el primer resultado.

## Qué significa una recomendación relevante
Una referencia concreta pesa más que un género amplio. Cada propuesta explica qué punto de contacto tiene con los gustos de la persona. «Cerca» prioriza coincidencias de sonido, estilo o idioma. «Cruce» conserva alguna afinidad y cambia otras. «Fuera del bucle» se aleja más y conserva una conexión que se pueda explicar. Si el catálogo ofrece pocas coincidencias, la lista se acorta y se pide una referencia adicional.

## El tono
Cercano, curioso y dinámico, sin juzgar los gustos musicales.
La web invita a usar lo conocido como punto de partida para explorar música nueva.

## Dirección visual

La referencia de identidad es la [memoria de UNLOOP en Figma](https://www.figma.com/design/iaJhJueQ6Nq8lml3gM8ZzR/MEM%C3%93RIA-UNLOOP?node-id=0-1). Consultar el [Style Tile](https://www.figma.com/design/iaJhJueQ6Nq8lml3gM8ZzR/MEM%C3%93RIA-UNLOOP?node-id=171-212), el [sistema visual](https://www.figma.com/design/iaJhJueQ6Nq8lml3gM8ZzR/MEM%C3%93RIA-UNLOOP?node-id=183-212) y la [portada del prototipo](https://www.figma.com/design/iaJhJueQ6Nq8lml3gM8ZzR/MEM%C3%93RIA-UNLOOP?node-id=166-258).

- **Base y acentos.** Negro `#000000`, blanco `#FFFFFF` y superficies oscuras `#1F1D1D` y `#302F2F`. Los acentos de la memoria son naranja `#FF7D00`, amarillo `#EEC800`, rosa `#FF0EB8`, lila `#A43BF1` y azul `#2037DC`. El rosa identifica la opción activa del menú. La onda combina los acentos; los textos de lectura mantienen el contraste de la base.
- **Tipografía.** Archivo Black para los titulares, con referencias de escritorio de 128 px para display, 64 px para H1 y 40 px para H2. TikTok Sans para cuerpo y menú, con 20 px como referencia y 140 % de interlineado para el cuerpo. Ajustar la escala a cada pantalla.
- **Portada y navegación.** Menú flotante redondeado, titular grande, una acción principal y la onda multicolor como firma y separador. Tomar del ejemplo «discover.» la claridad de la portada y de las filas de tarjetas. Usar Cosmos y Aesop como referencias de jerarquía y navegación.
- **Encuesta y resultados.** Dar protagonismo a una pregunta cada vez, con opciones breves y estados de selección claros. En resultados, dar prioridad a la portada, el título, el artista y el motivo de la recomendación. La galería recoge el gesto de pasar discos del prototipo y debe poder recorrerse también con botones y teclado.
- **Movimiento.** La entrada de formas y la onda acompañan el recorrido. Mantener el contenido accesible desde el inicio y ofrecer una versión sin movimiento cuando la persona lo prefiera.

## Referentes
- Last.fm: seguimiento de las escuchas y evolución de hábitos, sin centrar la web solo en estadísticas.
- Explore My Music Listening History y Spotify Wrapped: representación visual y narrativa progresiva, sin convertir UNLOOP en un resumen anual.
- Contrarreferente: rankings sin contexto ni experiencia de exploración.

## Decisiones
- 18/11/2026 · UNLOOP representa la idea de romper el ciclo de escuchar siempre lo mismo.
- 18/11/2026 · La portada principal mantiene una sola página con scrolls breves; los apartados desarrollados abren páginas propias desde el menú.
- 25/11/2026 · La portada con la pregunta abre el recorrido; la encuesta es el segundo scroll y el CTA azul lleva hasta ella.
- 18/11/2026 · La encuesta propia ofrece Familiar Territory, Crossover y Out of Comfort como distintos grados de descubrimiento.
- 23/11/2026 · La identidad visual mantiene fondo negro, letras blancas, el logo UNLOOP y la onda con acentos amarillo, naranja, rosa, lila y azul.
- 23/11/2026 · La pregunta de portada mantiene cuatro líneas exactas, con espacio claro entre el titular, el único botón y la onda.
- 23/11/2026 · La conexión con Spotify es opcional; sin conectarla la encuesta sigue disponible.
- 23/11/2026 · Las tarjetas de Descubre se abren de una en una y enlazan con la encuesta.
- 25/11/2026 · Los accesos por correo y redes usan Supabase Auth; Spotify usa OAuth PKCE separado y permite añadir las canciones sugeridas a una playlist.
- 25/11/2026 · Familiar Territory, Crossover y Out of Comfort tienen encuestas breves propias con recomendaciones del catálogo; el idioma de interfaz puede alternarse entre español e inglés.
- 25/11/2026 · El resultado visual presenta canciones en una fila de portadas en arco con un reproductor integrado; el Estudio UNLOOP selecciona y abre una ruta de descubrimiento y «Cómo funciona» explica el proceso en tres pasos.
- 09/12/2026 · La portada resume el proyecto y mantiene la encuesta en el segundo scroll. Descubre, Cómo funciona, Sobre el proyecto, Novedades y Estudio UNLOOP tienen páginas desarrolladas, con mapa interactivo y efectos de aura rainbow.
- 09/12/2026 · Las recomendaciones y sus enlaces usan el catálogo Spotify, no Apple Music. El estudio ordena canciones y prepara playlists; las transiciones Mix se configuran dentro de Spotify.

## Hipótesis (sin comprobar)
- Partir de los gustos personales y ofrecer distintos niveles de descubrimiento puede animar a encontrar música nueva.
- Una experiencia visual e interactiva puede hacer más atractivo ese descubrimiento.

## Descartado
- 23/11/2026 · Acceso automático al historial de Spotify: solo se consultan datos si cada persona conecta su cuenta y concede permisos.
- 18/11/2026 · Crear un Spotify Wrapped personal: UNLOOP usa la información para descubrir música, no solo para mostrar rankings.

## Estado
Hecho: análisis inicial de mi historial y referentes; definición de UNLOOP; portada de scroll breve y páginas de detalle, encuesta que usa el catálogo Spotify cuando la cuenta está conectada, base de acceso con Supabase y experiencia de ordenación de playlists.

Siguiente: introducir el Client ID de Spotify, configurar Supabase y Google/Apple, añadir la clave de Ticketmaster y probar el flujo publicado con las cuentas de demo autorizadas.

La encuesta principal avanza con Enter. Las encuestas express muestran resultados del catálogo Spotify en reproductores integrados. Para iniciar la conexión de Spotify aún hace falta el Client ID. La función Mix pertenece a Spotify; UNLOOP deja lista la secuencia y crea la playlist.


## Actualización · Resultado de la encuesta (25/11/2026)
Al terminar las preguntas, UNLOOP busca canciones, álbumes y artistas del catálogo Spotify usando los artistas favoritos, géneros, idioma, mood y nivel de descubrimiento. Muestra portadas y reproductores incrustados de Spotify; para generar el resultado hay que conectar una cuenta autorizada.

## Actualización · Menú y recorrido corto (09/12/2026)
La portada se centra en la pregunta y la encuesta. El menú hamburguesa organiza los destinos en columnas y la barra de accesos fija queda bajo la cabecera para saltar entre Inicio, Encuesta, Descubre, Novedades y Estudio. Spotify, Google y Apple vuelven a UNLOOP tras autorizarse cuando estén configuradas sus credenciales. Apple ID autentica la cuenta; Apple Music requiere una conexión musical distinta con MusicKit.
