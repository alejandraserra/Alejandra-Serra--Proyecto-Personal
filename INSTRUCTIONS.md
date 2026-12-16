<!--
INSTRUCTIONS.md · ¿Qué hacer y qué no hacer?
El criterio de aceptación: las condiciones que tiene que cumplir el resultado
para darlo por bueno. Se escribe ANTES de pedir, no después de ver el resultado.
Regla: si no se puede comprobar mirando el resultado, no es criterio. Es un deseo.
La mitad sale de tu CONTEXT.md (tono, decisiones, lo que falta, hipótesis).
Copia el bloque una vez por petición. Se va ajustando.
-->

# INSTRUCTIONS · [UNLOOP]

## [4/11] · [Diseño de la encuesta musical]

QUIERO: [Diseñar una encuesta integrada en la web de UNLOOP para conocer los gustos y preferencias musicales de los usuarios y utilizarlos como punto de partida para descubrir nuevos artistas.].

SERÁ BUENO SI:
- [Las preguntas son claras, sencillas y fáciles de responder.]
- [La encuesta recoge información suficiente para identificar los gustos musicales de cada usuario.]
- [Las respuestas permiten plantear los tres niveles de descubrimiento: Familiar Territory, Crossover y Out of Comfort.]
- [La experiencia resulta dinámica y cercana, y no parece un formulario largo o complicado.]
- [Se explica qué información se recoge y cómo se utilizará para orientar los descubrimientos.]

NO SIRVE SI:
- [La encuesta presupone que UNLOOP tiene acceso al historial de Spotify o a datos externos del usuario.]
- [Las preguntas son demasiado generales y no permiten conocer sus preferencias.]
- [El resultado se limita a recomendar artistas muy parecidos a los que ya escucha.]
- [Se incluyen preguntas o funciones que no tienen una utilidad clara dentro del proyecto.]

LO SABRÉ PORQUE: [Tendré una propuesta de encuesta con las preguntas, las posibles respuestas y una explicación de cómo se utilizará esa información para orientar las recomendaciones musicales de UNLOOP.]

## [23/11] · [Orden y ajustes de la web]

QUIERO: [Mantener UNLOOP como una sola página y ordenar el código y el registro por sus secciones de scroll, actualizando también SOUL.md y CONTEXT.md sin rehacer sus estructuras.]

SERÁ BUENO SI:
- [Los scrolls de Inicio, Nosotros, Descubre, Mi espacio y Encuesta se identifican con claridad en el código.]
- [Los cambios mantienen la estética negra, blanca y la paleta de la onda UNLOOP.]
- [La pregunta de portada respeta sus cuatro líneas indicadas y no se cruza con el botón ni con la onda.]
- [El LOG.md conserva su formato y recibe entradas breves según cambie cada sección.]
- [Si no está clara una decisión que pueda cambiar el resultado, se consulta antes de asumirla.]

NO SIRVE SI:
- [La web se convierte en varias páginas o se cambia radicalmente la estructura o estética sin que lo pida.]

LO SABRÉ PORQUE: [La web sigue siendo una sola página, pero su código y los documentos del proyecto resultan fáciles de recorrer por secciones.]

## [25/11] · [Acceso, catálogo y loops reales]

QUIERO: [Que correo, Google, Apple e Instagram puedan iniciar sesión en la demo; que la encuesta ofrezca canciones reales y permita guardarlas en Spotify.]

SERÁ BUENO SI:
- [La encuesta busca canciones en un catálogo y muestra título, artista y enlace real.]
- [Con Spotify conectado, se pueden crear playlists o añadir las canciones a una playlist elegida.]
- [Los nuevos loops parten de las preferencias escritas en la encuesta, sin analizar el historial de escucha de Spotify.]
- [Correo y redes usan autenticación real; los métodos quedan pendientes de configurar en Supabase y sus proveedores.]
- [LOG.md registra brevemente los cambios y la prueba requerida para cada integración.]

NO SIRVE SI:
- [La web indica que un acceso o guardado se completó cuando faltan credenciales o la API lo rechazó.]
- [Se exponen secretos de proveedores en los archivos públicos.]

LO SABRÉ PORQUE: [Al configurar las claves, podré iniciar sesión, completar la encuesta, guardar canciones en Spotify y volver a ver mis loops en Mi espacio.]

## [25/11] · [Prioridad y orden de navegación]

QUIERO: [Que la encuesta sea lo primero que vea una persona al entrar; después, que la web presente la idea de UNLOOP, el proyecto y los niveles de descubrimiento en un orden claro.]

SERÁ BUENO SI:
- [La encuesta aparece inmediatamente bajo la cabecera y es el primer scroll de la página.]
- [El menú desplegable usa una pantalla completa, enlaces grandes numerados y flechas como en las referencias.]
- [La encuesta ocupa el primer lugar del menú y cada enlace lleva a su sección correspondiente.]
- [Se conserva la estética y el contenido base de UNLOOP.]
- [LOG.md y las fichas reflejan el nuevo orden.]

NO SIRVE SI:
- [La encuesta queda al final o la persona tiene que buscarla entre otras secciones.]
- [El menú tapa su propia acción de cierre o dificulta llegar a una sección.]

LO SABRÉ PORQUE: [Al abrir la página aparece la encuesta; al abrir el menú puedo identificar y llegar a cada sección con claridad.]

## [25/11] · [Portada primero y acceso Spotify]

QUIERO: [Mantener la pregunta de UNLOOP como primer scroll, usar una sola caja azul con el texto «Encuentra tu próximo loop» y llevar desde ella a la encuesta del segundo scroll. Quiero que el icono de Spotify del acceso sea claro y reconocible, y que Google, Apple y Spotify completen accesos reales.]

SERÁ BUENO SI:
- [La pregunta ocupa el primer scroll y mantiene sus cuatro líneas exactas.]
- [El único botón azul lleva directamente a #encuesta y la encuesta aparece en el segundo scroll.]
- [El menú sigue el orden Inicio, Encuesta, Nosotros, Descubre.]
- [El botón de Spotify muestra el icono reconocible sobre un fondo donde contraste.]
- [Los accesos OAuth muestran errores claros si faltan credenciales o el proveedor no está configurado.]
- [LOG.md, CONTEXT.md y las fichas registran la nueva decisión sin borrar el historial previo.]

NO SIRVE SI:
- [La encuesta vuelve a ser la primera sección o el botón azul duplica el mensaje de marca.]
- [La interfaz simula un acceso completado sin conectar el proveedor real.]

LO SABRÉ PORQUE: [Puedo entrar a la página y ver primero la pregunta, abrir la encuesta con el botón azul y, al configurar los proveedores, acceder mediante Google, Apple o Spotify.]

## [25/11] · [Corrección de orden e icono]

QUIERO: [La pregunta de UNLOOP en el primer scroll, la encuesta como segundo scroll y un icono de Spotify nítido en la opción de conectar Spotify del inicio de sesión.]

SERÁ BUENO SI:
- [La secuencia en HTML, CSS, menú y fichas coincide: Inicio (01), Encuesta (02), Nosotros (03), Descubre (04), Mi espacio (05).]
- [El botón azul único dice «Encuentra tu próximo loop» y enlaza a la encuesta.]
- [El icono de Spotify se distingue bien del botón carbón y el texto sigue legible.]
- [LOG.md conserva el historial y añade esta corrección al final.]

NO SIRVE SI:
- [Se afirma que Spotify, Google o Apple ya están conectados mientras falten sus credenciales o configuración externa.]

LO SABRÉ PORQUE: [La primera pantalla muestra la pregunta; el botón abre la encuesta del siguiente scroll y el icono de Spotify se reconoce junto a las opciones de acceso.]


## [25/11] · [Recomendaciones al terminar la encuesta]

QUIERO: [Que al completar la encuesta aparezca una selección visual de canciones, álbumes y artistas que ayude a salir del loop musical, basada en las respuestas.]

SERÁ BUENO SI:
- [La búsqueda considera artistas favoritos, géneros, idioma, mood y distancia de descubrimiento.]
- [El resultado tiene portadas y tarjetas claras con enlaces al catálogo.]
- [La persona puede reproducir fragmentos si el catálogo los ofrece y pasar entre canciones.]
- [Spotify se usa para guardar las canciones en playlists, no es requisito para ver recomendaciones.]
- [La nueva interacción y las limitaciones del catálogo quedan anotadas en LOG.md.]

NO SIRVE SI:
- [Se muestran recomendaciones fijas o se presenta una búsqueda fallida como si hubiera funcionado.]

LO SABRÉ PORQUE: [Al terminar las preguntas se verá un resultado propio para esas respuestas, con canciones, álbumes, artistas y opciones para escuchar.]

## [25/11] · [Encuestas express e idioma]

QUIERO: [Mantener la portada y ampliar la exploración con encuestas breves para Familiar Territory, Crossover y Out of Comfort, selector ES/EN y avance con Enter.]

SERÁ BUENO SI:
- [Cada nivel abre una encuesta sencilla y genera recomendaciones distintas desde el catálogo según las respuestas y su nivel de descubrimiento.]
- [Los resultados incluyen canciones, álbumes, artistas, fragmentos disponibles y opción de guardado en Spotify.]
- [La preferencia de idioma cambia la interfaz y se conserva durante las visitas; los nombres de artistas y canciones permanecen como en el catálogo.]
- [Enter avanza la encuesta principal sin enviar el formulario por accidente.]
- [Se mantienen estética, portada, orden de scrolls y formato incremental de los documentos.]

NO SIRVE SI:
- [Las mini encuestas repiten un resultado fijo o confirman un guardado de Spotify sin autorización.]
- [El selector deja partes de la interfaz sin traducir o la página pierde la identidad UNLOOP.]

LO SABRÉ PORQUE: [Puedo completar cada encuesta, reproducir las vistas previas disponibles y cambiar ES/EN; el guardado pide conectar Spotify si todavía no está autorizado.]

## [25/11] · [Estudio visual y recorrido ampliado]

QUIERO: [Ampliar el proyecto con nuevas secciones útiles, cartas visuales apiladas para elegir una ruta musical y resultados presentados como la referencia de portadas en arco.]

SERÁ BUENO SI:
- [La canción activa destaca al centro y sus controles de escucha aparecen integrados justo debajo de las portadas.]
- [Las cartas del Estudio UNLOOP cambian la ruta seleccionada y abren su encuesta específica.]
- [La sección Cómo funciona explica en tres pasos la experiencia real de UNLOOP.]
- [Los nuevos bloques respetan fondo, tipografía, paleta y espaciado ya acordados; menú y fichas siguen el nuevo orden.]

NO SIRVE SI:
- [Las cartas son decorativas o llevan a rutas equivocadas.]
- [El resultado musical pierde la canción, artista, enlace o controles que ya ofrecía.]

LO SABRÉ PORQUE: [Al completar una encuesta puedo recorrer las portadas, cambiar la canción central, ver los controles debajo y probar cualquiera de las rutas del Estudio.]

## [09/12] · [Portada breve y apartados desarrollados]

QUIERO: [Conservar la portada y la encuesta como entrada, resumir el resto en la página inicial y abrir páginas propias desde el menú. Añadir auras animadas de color, información desplegable de géneros, un mapa fácil de entender, novedades y un estudio de playlists.]

SERÁ BUENO SI:
- [El menú principal tiene cuatro destinos claros; Novedades y Estudio aparecen como accesos adicionales.]
- [Descubre explica los tres niveles y cada género con artistas de referencia; sus encuestas express siguen conectadas a Spotify.]
- [Encuesta y reproductores trabajan con Spotify; los loops guardados sirven de base para noticias y conciertos cuando sus claves estén configuradas.]
- [El estudio permite seleccionar y reordenar una playlist, guardarla en Spotify y continuar en la función Mix de Spotify.]
- [La estética conserva negro, blanco y la paleta de la onda; LOG, SOUL, CONTEXT y fichas mantienen estructura y cambios breves.]
- [La portada queda reducida a inicio y encuesta; el menú de tres rayas abre un panel en columnas y la barra fija bajo la cabecera enlaza con las páginas desarrolladas.]

NO SIRVE SI:
- [Se presenta una conexión como funcional antes de añadir Client ID o credenciales de los proveedores.]
- [UNLOOP afirma mezclar audio de Spotify desde la página o muestra contenido de Apple Music.]

LO SABRÉ PORQUE: [Las rutas abren páginas distintas, los géneros muestran contexto y Spotify recibe la playlist reordenada. El estado pendiente de credenciales queda explicado en config.js y README.md.]

## Actualización · Referencia de Figma (14/12/2026)
La guía de color asigna naranja y amarillo a Familiar Territory, rosa y lila a Crossover y azul a Out of Comfort. Mantener el fondo oscuro, los textos claros y los acentos contenidos; las auras pueden moverse dentro de las tarjetas sin perder esa relación.

## Actualización · Frames de la web en Figma (14/12/2026)

QUIERO: [Implementar las pantallas y explicaciones del frame «PROTOTIPADO · 08 Capturas de la web» como están diseñadas, respetando la identidad y las interacciones descritas en Figma.]

SERÁ BUENO SI:
- [La secuencia incluye la entrada de círculos, la portada con onda, tres pasos, elección de inicio, encuesta, mapa de resultados, cartas musicales y Mi lista.]
- [La encuesta sigue el orden artistas, estilos, energía, idioma y distancia; Enter avanza y la escala de distancia actualiza la respuesta seleccionada.]
- [Las cartas de canciones explican la recomendación y conservan sus enlaces, guardado y reproductor Spotify disponible.]
- [Negro, blanco, tipografía y paleta se mantienen conforme a los frames y a la memoria de Figma.]

NO SIRVE SI:
- [Se toman los frames como inspiración genérica y se sustituyen por pantallas o textos inventados.]
- [Se muestra como conectada una función que depende de credenciales de Spotify aún pendientes.]

LO SABRÉ PORQUE: [El recorrido y las interacciones de la web corresponden a las pantallas y notas de Figma, y los cambios quedan anotados en LOG.md y FICHAS-LOOP.md.]

## Actualización · Capturas actuales de la web en Figma (14/12/2026)

QUIERO: [Copiar la composición de las capturas actuales de Figma en la web: cabecera, portada, encuestas, pasos del formulario y resultados.]

SERÁ BUENO SI:
- [La cabecera muestra logo, Encuestas, Tocadiscos, Explorar, Sobre UNLOOP, Empezar y menú hamburguesa en la misma píldora oscura.] 
- [La portada usa el titular grande, la pregunta del proyecto, «Empezar las encuestas», «Ir al tocadiscos» y la onda en la parte inferior.] 
- [Encuestas presenta las tres tarjetas, las métricas y el estado de «Tus resultados» como en las capturas.] 
- [La encuesta conserva las opciones y jerarquía visual mostradas; los accesos abren el formulario principal o su encuesta rápida correspondiente.]

NO SIRVE SI:
- [Se diseña una alternativa basándose solo en el tema o en la lámina explicativa de Figma.] 
- [Se pierden el menú, el acceso a tocadiscos o la navegación entre las encuestas.]

LO SABRÉ PORQUE: [La primera vista y los siguientes apartados reproducen las capturas de la web del Figma y se puede recorrer cada encuesta desde su tarjeta.]

## Actualización · Movimiento y encuesta de mood (14/12/2026)

QUIERO: [Dar más vida a la web con interacciones suaves y terminar la encuesta «¿Qué te apetece hoy?» sin apartarme de la identidad de UNLOOP.]

SERÁ BUENO SI:
- [Las entradas al hacer scroll, las respuestas al cursor y la onda hacen que la web se sienta activa y fácil de explorar.]
- [La encuesta guía por sonido, mood e idioma; usa el mood para preparar una selección del catálogo Spotify.]
- [El movimiento respeta la opción de reducir animaciones y no tapa controles ni texto.]

NO SIRVE SI:
- [Las animaciones distraen, mueven la página sin control o dificultan leer y pulsar.]
- [La encuesta da resultados sin tener en cuenta el mood elegido o ignora el sonido seleccionado.]

LO SABRÉ PORQUE: [Puedo moverme por las tarjetas, verlas entrar al desplazarme y terminar la encuesta con un resultado ligado a mis elecciones.]

## Actualización · Entrada de círculos y menú flotante (14/12/2026)

QUIERO: [Incluir la secuencia de círculos de colores que aparece al principio de la web y el menú que baja al desaparecer, siguiendo las capturas de Figma.]

SERÁ BUENO SI:
- [Los círculos llenan una retícula con los colores de la onda, aparece el logo y la secuencia se disuelve en unos 1,5 segundos.]
- [El menú entra desde arriba y queda flotando durante la navegación; la onda mantiene un movimiento suave.]
- [La experiencia funciona en móvil y se omite si el dispositivo pide reducir el movimiento.]

NO SIRVE SI:
- [El inicio bloquea la web demasiado tiempo o el menú queda oculto tras la animación.]
- [El movimiento dificulta leer, navegar o usar la encuesta.]

LO SABRÉ PORQUE: [Al abrir la página veo los círculos, el logo y el menú entrando en secuencia; después puedo navegar con normalidad.]

## Actualización · Retícula de entrada y Spotify (14/12/2026)

QUIERO: [Que los círculos ocupen toda la pantalla y se apaguen/desvanezcan como en las nuevas capturas, sin que aparezca el logo; usar el Client ID que he proporcionado para Spotify.]

SERÁ BUENO SI:
- [La retícula cubre el viewport sin huecos en distintas proporciones y los círculos bajan brillo y opacidad hasta desaparecer por completo.]
- [No aparece el logo durante la animación de entrada.]
- [El Client ID público queda configurado en `config.js` y la web inicia Spotify con OAuth PKCE.]
- [Se explica que la URL de retorno debe estar autorizada exactamente en el panel de Spotify.]

NO SIRVE SI:
- [Las bolas dejan bandas negras alrededor, quedan como un panel pequeño en medio de la pantalla o aparece el logo durante la secuencia.]
- [Se afirma que Spotify ya puede completar la autorización antes de registrar su Redirect URI.]

LO SABRÉ PORQUE: [La entrada llena la pantalla como en las referencias y, al registrar la URL de retorno, puedo volver a UNLOOP después de autorizar Spotify.]

## Actualización · Estudio de mezclas (14/12/2026)

QUIERO: [Poder elegir canciones de mis encuestas, playlists o búsquedas y juntarlas en mezclas chulas; la interfaz se inspira en los platos de referencia, manteniendo el estilo UNLOOP.]

SERÁ BUENO SI:
- [Puedo añadir canciones de varias fuentes y decidir cuáles entran en la mezcla.]
- [Puedo escuchar una vista previa, quitar pistas y cambiar el orden de la secuencia.]
- [La mesa muestra tres platos y controles con la paleta negra y rainbow de UNLOOP.]
- [Puedo guardar la selección como playlist privada en Spotify.]

NO SIRVE SI:
- [El Estudio solo importa una playlist completa y no deja combinar fuentes o elegir pistas.]
- [La web da a entender que mezcla audio real cuando las transiciones se editan en Spotify Mix.]

LO SABRÉ PORQUE: [Puedo construir una selección con canciones de varias fuentes, probar su preescucha y guardarla en Spotify.]

## [15/12] · [Orden del repositorio según la corrección del profesor]

QUIERO: [Ordenar el GitHub como pidió el profesor: archivos JavaScript en una carpeta `javascript`, CSS en `css` y los `.md` con una función clara, sin cambiar el formato de las fichas.]

SERÁ BUENO SI:
- [Todos los `.js` están en `javascript/` y todos los `.css` en `css/`, y las páginas los cargan sin errores.]
- [En la raíz solo quedan las páginas `.html`, README y las fichas CONTEXT, INSTRUCTIONS, SOUL, LOG y FICHAS-LOOP.]
- [El README explica qué hay en cada carpeta.]
- [Las fichas mantienen su estructura y reciben entradas breves.]

NO SIRVE SI:
- [Algún enlace o script deja de cargar después de mover los archivos.]
- [Se reescriben las fichas o se cambia su formato.]

LO SABRÉ PORQUE: [Al abrir el repositorio se entiende la estructura de un vistazo y la web publicada funciona igual que antes.]

## [15/12] · [Estética del Figma, encuestas, tocadiscos y novedades]

QUIERO: [Que la web siga la estética de las capturas de la memoria de Figma y tenga tres apartados completos: encuestas para salir del bucle, un tocadiscos para mezclar canciones y novedades de mis artistas.]

SERÁ BUENO SI:
- [La entrada, la portada, la encuesta, los resultados y Mi lista se ven como en las capturas de Figma.]
- [Hay varias encuestas y cada una devuelve una propuesta para salir del bucle.]
- [El tocadiscos deja mezclar canciones de las encuestas, de las recomendaciones o de una búsqueda propia.]
- [Novedades muestra lanzamientos, conciertos y noticias de mis artistas y deja seguir a otros.]
- [Encuestas, Tocadiscos y Novedades están en el menú principal.]
- [El código sigue separado en `css/` y `javascript/`.]

NO SIRVE SI:
- [Se presenta como conectada una función que necesita Spotify sin haber iniciado sesión.]
- [El repositorio vuelve a llenarse de archivos sueltos.]

LO SABRÉ PORQUE: [Puedo entrar, hacer una encuesta, pinchar canciones en el tocadiscos y ver las novedades de un artista que sigo, en ordenador y en móvil.]

## [15/12] · [Entrada, conexión con la música y Excel compartido]

QUIERO: [Que las bolas de la entrada se queden mientras eliges cómo entrar (regístrate, inicia sesión o anónimo), que la web se conecte a la cuenta de música de cada persona para afinar las recomendaciones y que los datos de todos se acumulen en un Excel para que la web aprenda.]

SERÁ BUENO SI:
- [Las bolas siguen detrás de la ventana de entrada y desaparecen al entrar.]
- [Regístrate, Inicia sesión y Entrar como anónimo se ven a la vez, y la opción anónima avisa de que las respuestas no se guardan y las recomendaciones no serán tan exactas.]
- [Spotify inicia sesión de verdad y lee artistas y canciones más escuchados.]
- [Los datos de cada persona registrada llegan a una misma hoja que se puede descargar como Excel.]
- [Las recomendaciones tienen en cuenta lo que han guardado otras personas.]

NO SIRVE SI:
- [Se simula una conexión con Apple Music o Amazon Music que no existe.]
- [La web enseña nombres o emails de otras personas.]

LO SABRÉ PORQUE: [Al entrar con Spotify veo mis artistas; al registrarme aparece mi fila en la hoja; en los resultados veo «Lo han guardado X personas en UNLOOP».]

## [15/12] · [Tocadiscos tipo estudio]

QUIERO: [Un tocadiscos fácil, entretenido y con muchas posibilidades, como un pequeño GarageBand, con la estética de UNLOOP.]

SERÁ BUENO SI:
- [El brazo se baja sobre el disco para que suene y se sube para pararlo, como en un tocadiscos de verdad.]
- [Se ve en grande el nombre de la canción que suena y su artista.]
- [Cada botón hace algo que se nota: los vinilos cambian el disco y cada efecto cambia el sonido.]
- [Hay cosas para tocar encima (pads, ritmo) y se puede grabar la mezcla.]

NO SIRVE SI:
- [Hay controles que no hacen nada o que no se entienden sin explicación.]
- [La estética se aleja del negro y la paleta de UNLOOP.]

LO SABRÉ PORQUE: [Puedo poner una canción con el brazo, cambiar el vinilo, activar efectos, tocar pads, crear un ritmo y descargar mi mezcla sin leer instrucciones.]

## [15/12] · [Mesa de DJ con dos platos y canciones en Novedades]

QUIERO: [Un tocadiscos mucho más completo, como you.dj, pero fácil: mover la barra, mezclar canciones de verdad y tener muchas opciones. En Novedades, ir a la última canción del artista, no a su perfil.]

SERÁ BUENO SI:
- [Hay dos platos con su canción a la vista y se puede mezclar de uno a otro con el crossfader o con un botón.]
- [La barra de cada plato y el brazo mueven la canción; hay bucle, memorias, velocidad y scratch.]
- [Cada plato tiene graves, medios, agudos, filtro y volumen.]
- [En Novedades cada lanzamiento abre su canción, se puede escuchar ahí y llevar al tocadiscos.]

NO SIRVE SI:
- [Algún botón no hace nada o la mezcla corta la música de golpe.]
- [Los enlaces de Novedades llevan al perfil del artista.]

LO SABRÉ PORQUE: [Cargo una canción en A y otra en B, mezclo de una a otra, me muevo por la canción con la barra y abro la última canción de un artista desde Novedades.]

## [15/12] · [Móvil, iPad, ordenador y tocadiscos más sencillo]

QUIERO: [Que la web funcione bien en móvil, iPad y ordenador, también al hacer pequeña la ventana, y que el tocadiscos sea más sencillo y esté explicado.]

SERÁ BUENO SI:
- [Ninguna página se sale de la pantalla ni se solapa con el menú, de 320 a 1920 píxeles de ancho.]
- [El tocadiscos suena también en Safari, iPhone e iPad.]
- [El tocadiscos explica en tres pasos cómo se usa y esconde los controles avanzados hasta que se piden.]

NO SIRVE SI:
- [Hay que hacer zoom o desplazarse de lado para usar una página (salvo los mapas, que avisan de que se deslizan).]
- [Un plato no suena al pulsar A, B o «Poner».]

LO SABRÉ PORQUE: [Abro la web en el móvil, el iPad y el ordenador, estrecho la ventana y todo sigue en su sitio; pongo una canción en A y suena.]

## [16/12] · [Entrar con contraseña y registros en el Excel]

QUIERO: [Que registrarse e iniciar sesión funcione de verdad y que cada registro quede en el Excel. Quitar de la entrada lo que no funciona.]

SERÁ BUENO SI:
- [Al registrarte creas una contraseña y con ella entras desde cualquier dispositivo.]
- [La web explica qué hacer si te registraste antes sin contraseña o con Spotify.]
- [Cada persona registrada aparece en la pestaña «Registros» de la hoja.]

NO SIRVE SI:
- [Iniciar sesión solo funciona en el navegador donde te registraste.]
- [La contraseña se ve tal cual en la hoja.]

LO SABRÉ PORQUE: [Me registro en el ordenador, entro con el mismo email y contraseña en el móvil y veo mi fila en «Registros».]

## [16/12] · [Fotos, portadas y color]

QUIERO: [Fotos de todos los artistas y portadas de todas las canciones, sobre todo en el tocadiscos, y más color en Investigación con las imágenes de los referentes del Figma.]

SERÁ BUENO SI:
- [Cada ficha de artista tiene foto y cada canción su portada, con el tratamiento de color de la web.]
- [Al poner una canción en un plato se ve su portada.]
- [Cada referente lleva su imagen del Figma.]

NO SIRVE SI:
- [Queda algún cuadrado negro donde debería haber una portada.]
- [Las fotos rompen la estética (a todo color, sin tratamiento).]

LO SABRÉ PORQUE: [Pongo «La Graciosa» de Quevedo y veo su portada en la lista y en el plato.]

## [16/12] · [Scroll y espaciado]

QUIERO: [Que al bajar esté todo, sin huecos, sin contenido escondido a los lados y con el espaciado del Figma. «Sobre UNLOOP» con lo necesario, no copiado de la memoria.]

SERÁ BUENO SI:
- [El menú lleva directamente al principio de cada apartado.]
- [Los bloques aparecen con una animación suave al bajar.]
- [Nada queda pegado: 24 px entre tarjetas y el texto de pads y efectos cabe entero.]

NO SIRVE SI:
- [Hay que desplazarse de lado o aparecen huecos negros entre secciones.]
- [En «Sobre UNLOOP» aparecen el villano, el tono de voz o las cuatro preguntas.]

LO SABRÉ PORQUE: [Bajo por todas las páginas en el móvil y en el ordenador y todo está en su sitio.]

## [16/12] · [Interacción como la web de Apple]

QUIERO: [Que la web sea más interactiva, con cosas para mover, girar y ampliar, como la web de Apple, pero siguiendo la estética del Figma.]

SERÁ BUENO SI:
- [Al bajar por el inicio, un disco gira y va enseñando cómo funciona UNLOOP y los tres niveles.]
- [El disco se puede girar con el dedo o el ratón.]
- [Las tarjetas reaccionan al pasar por encima, las cifras cuentan y las imágenes se pueden ampliar.]

NO SIRVE SI:
- [El movimiento tapa el contenido o impide bajar por la página en el móvil.]
- [Aparecen formas o colores que no están en el Figma.]

LO SABRÉ PORQUE: [Bajo por el inicio en el móvil y en el ordenador, giro el disco y amplío la captura de un referente.]


## [16/12] · [Ajuste visual con la memoria Figma]

QUIERO: [Que la web siga el grafismo y las capturas web que hay en la memoria Figma de UNLOOP, manteniendo las funciones que ya tiene.]

SERÁ BUENO SI:
- [La portada combina titulares Archivo Black, paleta UNLOOP, círculos de color y onda animada, con espacio entre cada elemento.]
- [La navegación en píldora y las tarjetas oscuras redondeadas usan rosa para señalar estados activos.]
- [La entrada de círculos llena la pantalla, se desvanece y no muestra el logotipo.]

NO SIRVE SI:
- [La onda, el título, los círculos o los botones se pisan.]
- [Aparecen fondos o colores fuera de la paleta definida en la memoria.]

LO SABRÉ PORQUE: [La portada y la entrada mantienen el lenguaje visual de las capturas del Figma en escritorio y móvil.]

## [16/12] · [Disco de géneros y fotos siempre]

QUIERO: [Un mapa de géneros que combine con el Figma y sea interactivo, y que ningún artista, canción o disco se quede sin foto.]

SERÁ BUENO SI:
- [El mapa parece un disco: negro, líneas finas, píldoras y el color solo en detalles.]
- [Al pulsar un género, se pone en el centro y el resto se recoloca con una transición suave.]
- [El disco se puede girar y los nombres nunca se tapan entre sí.]
- [Si una foto falla, aparece otra en su lugar.]

NO SIRVE SI:
- [Hay bolas grandes de colores encima de los nombres.]
- [Queda alguna ficha de artista sin foto.]

LO SABRÉ PORQUE: [Pulso varios géneros en el móvil y en el ordenador, giro el disco y todas las fichas de artista tienen foto.]

## [16/12] · [Web más directa]

QUIERO: [Menos información innecesaria: que todo aparezca más directo, empezando por el tocadiscos.]

SERÁ BUENO SI:
- [Cada página tiene un solo título y se entiende de un vistazo.]
- [Las explicaciones de uso salen al pasar el ratón, no en pantalla.]
- [No hay avisos repetidos de modo anónimo en cada página.]

NO SIRVE SI:
- [Se pierde contenido de la investigación o del proyecto.]
- [Algún control deja de entenderse sin explicación.]

LO SABRÉ PORQUE: [Abro el tocadiscos y solo veo los platos, la mezcla y los nombres de los botones.]

QUIERO: [Quitar todo lo de iniciar sesión o conectar con Spotify, porque no funciona para todo el mundo.]

SERÁ BUENO SI:
- [Las canciones y los artistas siguen llevando a Spotify.]
- [Se puede seguir subiendo el historial descargado de Spotify, Apple Music o Amazon Music.]

NO SIRVE SI:
- [Queda algún botón, aviso o texto que invite a conectar Spotify.]

LO SABRÉ PORQUE: [En la entrada solo veo email y entrar sin cuenta, y en Novedades ya no sale el aviso verde.]
