<!--
CONTEXT.md · ¿De qué va mi proyecto y qué está decidido?
Es el mapa de tu proyecto, no su documentación: lo mínimo para que alguien que
no te conoce (persona o IA) entienda qué haces, con qué y qué está decidido.
-->

# CONTEXT · UNLOOP
Última actualización: 14/12/2026

## La pregunta
¿POR QUÉ TENIENDO ACCESO A TANTA DIVERSIDAD MUSICAL, SEGUIMOS ESCUCHANDO LO QUE YA CONOCEMOS?

## Los datos
- Fuente 1: mi historial personal de Spotify (2018–2026): 1.873 horas de escucha, 53.385 reproducciones, 7.466 canciones, 2.249 artistas y 5.078 álbumes.
- Fuente 2: encuesta de cinco preguntas integrada en la web, que recoge artistas, estilos, idiomas, moods y distancia de descubrimiento. No hay un registro centralizado de respuestas.
- Las recomendaciones del catálogo Spotify requieren que la persona conecte la cuenta y autorice la app; la portada y encuesta siguen siendo públicas.
- Las preferencias de encuestas guardadas se mantienen en el navegador; UNLOOP no analiza el historial de escucha ni las canciones del usuario en Spotify.
- El inicio por correo y Google/Apple/Instagram requiere proyecto y credenciales de Supabase. El Client ID público de Spotify ya está en `config.js`; falta registrar la URL de retorno en Spotify for Developers. Conciertos necesita su clave de Ticketmaster.

## El tono
Cercano, curioso y dinámico, sin juzgar los gustos musicales.
La web invita a usar lo conocido como punto de partida para explorar música nueva.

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
- 14/12/2026 · El Estudio permite combinar pistas de resultados de encuestas guardados, playlists conectadas y búsquedas del catálogo Spotify; muestra tres platos, preescucha, reordenación y creación de playlist. Las transiciones de audio se terminan en Spotify Mix.
- 14/12/2026 · La memoria de Figma concreta la paleta semántica: naranja/amarillo para lo familiar, rosa/lila para el cruce y azul para lo desconocido. Negro, blanco y carbón dominan; Archivo Black y TikTok Sans se mantienen. El aura de cada ruta puede variar según su distancia.
- 14/12/2026 · Los frames de «Capturas de la web» y sus notas definen la secuencia real: entrada de círculos, portada, pasos, encuesta de cinco partes, mapa de resultados, recomendaciones en cartas y lista local. Seguir ese orden y sus textos al implementar.
- 15/12/2026 · La web sigue la estética de las capturas de la memoria de Figma: entrada de bolas, menú en píldora, «Break the listening loop», encuesta en cinco pasos, mapa de tu bucle y tarjetas inclinadas. Se reúne en `index.html`, `css/unloop.css` y `javascript/unloop.js`; las páginas anteriores se retiran.
- 15/12/2026 · Tres apartados principales en el menú: Encuestas, Tocadiscos y Novedades. Novedades permite seguir artistas y reúne lanzamientos, conciertos, noticias y vídeos.
- 15/12/2026 · Entrada: las bolas se quedan mientras se elige cómo entrar (Spotify, historial de Apple Music o Amazon Music, registro, inicio de sesión o anónimo) y desaparecen al entrar. Entrar como anónimo avisa de que no se guarda nada y de que las recomendaciones serán menos exactas.
- 15/12/2026 · Spotify se conecta de verdad con el Client ID público (OAuth PKCE). Apple Music y Amazon Music no permiten conectar cuentas desde otras webs: se usa el historial descargado, sin simular conexiones.
- 15/12/2026 · Los datos de todos los usuarios registrados se reúnen en una hoja de Google Sheets (Excel compartido) mediante Google Apps Script. La web solo recibe recuentos anónimos (artistas guardados y ya conocidos) y los usa para ordenar las recomendaciones.
- 15/12/2026 · El tocadiscos pasa a ser un estudio oscuro con la estética de UNLOOP, inspirado en GarageBand: brazo que se baja y se sube para poner y parar, nombre de la canción siempre visible, vinilos de colores, efectos, pads, caja de ritmos y grabación.
- 15/12/2026 · En Encuestas, las cifras se sustituyen por una guía de por cuál empezar.
- 15/12/2026 · Novedades muestra lanzamientos reales sin iniciar sesión (catálogo público de Apple Music); con Spotify conectado usa Spotify. Se arregla la vuelta de Spotify en modo anónimo.
- 15/12/2026 · Las fotos de artistas vienen de Deezer y se tratan en duotono con la paleta de UNLOOP y una bola encima. Se retira FICHAS-LOOP.md.
- 15/12/2026 · Si Deezer no responde, las fotos se buscan en Wikipedia (solo si el título coincide con el artista). El mapa de géneros pasa a ser una constelación de bolas con la paleta, líneas entre géneros vecinos y anillos de cerca / a medio camino / lejos.
- 15/12/2026 · El tocadiscos pasa a tener dos platos y mesa de mezclas, inspirado en you.dj pero más sencillo. Novedades enlaza a la canción concreta, no al perfil del artista. La hoja de Google Sheets queda conectada.
- 15/12/2026 · Siguiendo la corrección del profesor, el repositorio se ordena: JavaScript en `javascript/`, estilos en `css/` y solo README y las cinco fichas como `.md` en la raíz. Se retiran `logo.md`, la carpeta de copias antiguas de las fichas y `artistas.html`.
- 15/12/2026 · La entrada deja solo Spotify como conexión: Apple Music y Amazon Music no dejan conectar cuentas y su historial se sube desde dentro de la web. El registro pide contraseña y el inicio de sesión se comprueba en la hoja de Google, así funciona desde cualquier dispositivo. Efectos y vinilos salen de la mesa de mezclas y van debajo de los platos.
- 16/12/2026 · Para entrar con email hace falta contraseña (se guarda cifrada). Iniciar sesión comprueba la cuenta en la hoja de Google, así se puede entrar desde cualquier dispositivo. Los registros van a la pestaña «Registros».
- 16/12/2026 · Todas las canciones llevan su portada y todos los artistas su foto. Si no se encuentra foto del artista, se usa la portada de su canción más conocida. Las portadas del tocadiscos van en un solo color de la paleta.
- 16/12/2026 · «Sobre UNLOOP» se queda en lo esencial (pregunta, datos, idea y tres niveles); lo demás de la memoria no se copia en la web. Investigación gana color y cada referente lleva su imagen del Figma dentro de un disco.
- 16/12/2026 · Scroll: sin huecos vacíos, sin filas que se deslizan de lado (cuadrícula con «Ver más») y con una aparición suave de cada bloque al bajar. El espaciado sigue el Figma: múltiplos de 8, 24 px entre tarjetas y 120 px entre secciones.
- 16/12/2026 · Más interacción, al estilo de la web de Apple pero con las reglas del Figma (discos, formas redondas, la onda que no para, tarjetas que se enderezan): en Inicio, «Cómo funciona» y «Tres niveles» pasan a ser una escena en la que un vinilo gira al bajar y al arrastrarlo, y de él salen el bucle, los tres niveles y tus artistas. Además, la portada reacciona al scroll, las tarjetas se inclinan siguiendo el cursor, las cifras cuentan hacia arriba y las capturas de los referentes se amplían al pulsarlas.
- 16/12/2026 · El mapa de géneros pasa a ser un disco, siguiendo el Figma (negro, líneas de 1 px, píldoras y el color solo en detalles): el género elegido va en el centro, como la etiqueta del vinilo, y el resto se reparte en tres surcos (cerca, a medio camino, lejos). Al pulsar un género, todo se recoloca en 0,6 s; el disco gira despacio y se puede girar arrastrándolo. Si una foto de artista no carga, se busca otra.
- 16/12/2026 · Cada página lleva un solo título, sin la etiqueta pequeña que lo repetía encima, y más pequeño (48 px en ordenador, 30 px en móvil). En «Sobre UNLOOP» el título es «Sobre UNLOOP» y no repite el lema de la portada.
- 16/12/2026 · Toda la web más directa: las frases que explican cómo usar algo salen solo al pasar el ratón (títulos con una «i»), se quitan los avisos amarillos de modo anónimo de cada página (se mantiene el de la entrada), los subtítulos de los efectos, «Mesa de mezclas», «Plato vacío», los números 1 a 5 del tocadiscos y los rótulos de ayuda de Novedades. El contenido (Investigación, Sobre UNLOOP, Preguntas frecuentes, el porqué de cada recomendación) se queda igual.
- 16/12/2026 · El menú queda en cuatro apartados: Unloop-it (las encuestas, con un nombre propio de la web), Tocadiscos, Descubre y Sobre UNLOOP. Descubre junta Novedades y Explorar en un solo apartado, con un título y cuatro pestañas: Novedades, Artistas, Géneros y Mi lista.
- 16/12/2026 · Menos ruido visual: al entrar en el tocadiscos salen primero los platos y la mezcla; la lista de canciones va debajo y la guía de tres pasos al final. En el inicio se quitan «Hoy en UNLOOP» y «Apartados», que repetían el menú.
- 16/12/2026 · La entrada sigue el referente del Figma: todo centrado, logo arriba, título en mayúsculas, botones-píldora oscuros con icono («Continuar con Spotify», «Continuar con email», «Continuar sin cuenta»), campos blancos redondeados y «¿No tienes cuenta?» abajo; sin amarillo. Al volver, el título es «¡Hola de nuevo!». En Novedades solo salen discos y singles del propio artista, no recopilatorios.
- 16/12/2026 · Unloop-it sin el enlace «Conecta tu app» (ni en el submenú) y con las cuatro tarjetas alineadas. En Sobre UNLOOP se quita la frase «Tenemos millones de canciones…», porque la pregunta de debajo dice lo mismo, y también el título visible «Sobre UNLOOP»: la página empieza con la onda y la pregunta hace de título.
- 16/12/2026 · Artistas, álbumes y canciones en carrusel con flechas y tarjetas más grandes (tocadiscos, «Esta semana», «Sorpréndeme» y Novedades). En el inicio, debajo de la portada, un bloque «Qué es UNLOOP» con tres pasos: Responde, Descubre, Mezcla.
- 16/12/2026 · Se quita iniciar sesión y conectar con Spotify en toda la web (en modo de prueba solo deja 5 cuentas y no sirve para la clase). Las canciones y artistas siguen llevando a Spotify, y el historial descargado se sube en «Sube tu historial».
- 16/12/2026 · El inicio suma escenas que se mueven al bajar, como el disco de «Cómo funciona»: los pasos de «Qué es UNLOOP» se encienden, las encuestas de Unloop-it se abren en abanico, el tocadiscos se monta paso a paso (vinilo, brazo, segundo disco con crossfader, pads).
- 16/12/2026 · El bloque «Descubre» (Explorar y Novedades) sale del inicio; se llega desde el menú.
- 16/12/2026 · Sobre UNLOOP termina solo con «¿Sales del bucle?» (sin la cinta de palabras). En el tocadiscos, 24 px entre «Graba tu mezcla» y los pasos.
- 14/12/2026 · Las capturas más recientes de la web en Figma son la referencia visual directa: cabecera en una píldora con navegación y menú; portada «Break the listening loop» con la pregunta, dos CTA y onda; tarjetas de encuestas y bloque «Tus resultados».

## Hipótesis (sin comprobar)
- Partir de los gustos personales y ofrecer distintos niveles de descubrimiento puede animar a encontrar música nueva.
- Una experiencia visual e interactiva puede hacer más atractivo ese descubrimiento.

## Descartado
- 23/11/2026 · Acceso automático al historial de Spotify: solo se consultan datos si cada persona conecta su cuenta y concede permisos.
- 18/11/2026 · Crear un Spotify Wrapped personal: UNLOOP usa la información para descubrir música, no solo para mostrar rankings.

## Estado
Hecho (16/12/2026): análisis de mi historial y referentes; definición de UNLOOP; web publicada en GitHub Pages con entrada (email con contraseña o anónimo), tres encuestas con resultados en tres niveles, tocadiscos de dos platos, Novedades, Explorar (artistas, disco de géneros, Mi lista), Sobre UNLOOP e Investigación; registros en la hoja de Google con inicio de sesión desde cualquier dispositivo; fotos de artistas y portadas en toda la web.

Siguiente: probar el tocadiscos con sonido real en Safari, iPhone e iPad; revisar que cada foto de artista sea la persona correcta; decidir si la escena del vinilo de Inicio se queda o se vuelve a «Cómo funciona» y «Tres niveles» como antes; decidir si conciertos y noticias se quedan como enlaces de búsqueda.

La encuesta principal avanza con Enter. Las encuestas express muestran resultados del catálogo Spotify en reproductores integrados. El Client ID está configurado; para iniciar OAuth, la URL de retorno debe estar autorizada en Spotify for Developers. La función Mix pertenece a Spotify; UNLOOP deja lista la secuencia y crea la playlist.

Actualización 14/12: el movimiento debe hacer la interfaz más explorable sin competir con la tipografía, el negro y la onda. Se añaden respuestas al cursor y al scroll, y la encuesta «¿Qué te apetece hoy?» pide un género y un mood para afinar la selección; el idioma sigue siendo opcional.

Actualización 14/12: al cargar, una retícula de círculos con la paleta UNLOOP llena la entrada y se disuelve para dar paso al menú flotante. No aparece el logo durante esta secuencia; si el dispositivo pide reducir el movimiento, la web entra directamente.

Actualización 14/12: el Client ID público de Spotify se añadió a `config.js`. La URL de retorno publicada es `https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/` y debe añadirse literalmente a Redirect URIs en Spotify for Developers. La entrada de círculos calcula filas y columnas a partir del viewport para llenar la pantalla y bajar brillo/opacidad antes de desvanecerse.

Actualización 14/12: la retícula de entrada se ajustó para cubrir el viewport sin huecos, con círculos que se desvanecen por completo. Se eliminó el logo de la animación inicial.

Actualización 14/12: Estudio UNLOOP ahora reúne tres fuentes de canciones (resultados de encuesta guardados en el navegador, playlists conectadas y búsqueda libre en Spotify), con tres platos visuales, preescucha, orden manual y creación de playlist. El crossfader y los colores son controles visuales de selección; las transiciones de audio se aplican en Spotify Mix.


## Actualización · Resultado de la encuesta (25/11/2026)
Al terminar las preguntas, UNLOOP busca canciones, álbumes y artistas del catálogo Spotify usando los artistas favoritos, géneros, idioma, mood y nivel de descubrimiento. Muestra portadas y reproductores incrustados de Spotify; para generar el resultado hay que conectar una cuenta autorizada.

## Actualización · Menú y recorrido corto (09/12/2026)
La portada se centra en la pregunta y la encuesta. El menú hamburguesa organiza los destinos en columnas y la barra de accesos fija queda bajo la cabecera para saltar entre Inicio, Encuesta, Descubre, Novedades y Estudio. Spotify, Google y Apple vuelven a UNLOOP tras autorizarse cuando estén configuradas sus credenciales. Apple ID autentica la cuenta; Apple Music requiere una conexión musical distinta con MusicKit.

Actualización 15/12: la web se entra con Spotify, con cuenta de email o como invitado; los datos se guardan en el navegador. Hay tres encuestas (descubrimiento, «¿Cuánto repites?» y «¿Qué te apetece hoy?»), un tocadiscos que mezcla canciones de encuestas, mood, Mi lista, playlists propias o búsquedas (fragmentos de 30 s) y Novedades con lanzamientos de Spotify, enlaces a conciertos y noticias. Falta añadir la URL de la web a Redirect URIs en Spotify for Developers para que el inicio de sesión funcione aquí.


## Ajuste visual según la memoria Figma (16/12/2026)
La web aplica el grafismo de UNLOOP a la portada y sus interacciones: fondo negro, grises cálidos en tarjetas, tipografía Archivo Black para titulares y TikTok Sans para interfaz, acentos naranja/amarillo/rosa/lila/azul, tarjetas redondeadas y navegación en píldora. La portada incorpora los círculos de color y mantiene la onda animada. La entrada de círculos ocupa el viewport, no lleva logotipo y se desvanece antes de mostrar el acceso.
