<!--
LOG.md · ¿Qué hemos probado y qué ha pasado?
El registro de lo que has probado con la IA y de qué ha pasado.
- Una entrada por petición, con su fecha, en pocas líneas.
- Lo importante es «Aprendido»: la próxima vez irá a tu criterio o a tu SOUL.md.
- También va en los archivos del proyecto: así la IA sabe qué ya no funciona.
- Lo puede generar / actualizar la IA: revisa lo que escribe.
-->

# LOG · [UNLOOP]

## Secciones de la web
- Entrada · bolas de colores y acceso con email o sin cuenta.
- Inicio `#inicio` · portada, Qué es UNLOOP, Unloop-it, Tocadiscos y Cómo funciona.
- Unloop-it `#encuestas` · las tres encuestas y tus resultados.
- Resultados `#resultados` · los artistas sobre la onda y en tres niveles.
- Tocadiscos `#tocadiscos` · dos platos, mesa de mezclas, efectos, pads y grabación.
- Descubre `#novedades`, `#nuevos`, `#generos` y `#mi-lista` · Novedades, Artistas, Géneros y Mi lista.
- Sobre UNLOOP `#about`, `#investigacion` y `#preguntas` · el proyecto, la investigación y las preguntas frecuentes.
- Sube tu historial `#importar` · lectura del historial descargado.

## [18/11] · [Primera propuesta web]
Criterio: [crear una primera versión navegable de UNLOOP con identidad visual, fotografía, frase principal, navegación y encuesta usable. ✅]
Aprendido: [la encuesta puede recoger artistas, sonidos, moods y distancia de descubrimiento sin acceder a Spotify. El resumen es local y orientativo; todavía no hay un sistema de recomendaciones real. Los PDF de referencia no pudieron abrirse en la vista previa disponible, así que la propuesta se basó en CONTEXT.md. La fotografía y las tipografías se cargan desde servicios externos.]

## [18/11] · [Ajuste visual según las referencias]
Criterio: [rehacer la portada siguiendo las capturas: fondo negro, cabecera carbón, tipografía gruesa blanca, logo multicolor, onda de sonido y acentos azul, naranja, verde, amarillo y turquesa. Añadir recorrido hacia la encuesta dentro de la página. ✅]
Aprendido: [la portada sigue la composición de las capturas y la encuesta muestra una selección musical de ejemplo a partir de los géneros elegidos. No hay conexión con Spotify ni catálogo conectado; la selección se identifica como una primera muestra, no como un análisis del historial personal.]

## [23/11] · [Logo y navegación]
Criterio: [usar el logo proporcionado, explicar el origen del proyecto en “Nosotros”, renombrar la sección de exploración y dejar el menú solo tras el botón de tres líneas. Cambiar el enlace del encabezado a “Inicia sesión”. ✅]
Aprendido: [el logo de la captura se guardó en assets/unloop-logo.png. El menú inferior desapareció; la navegación se abre desde el icono hamburguesa. “Inicia sesión” abre una maqueta visual y avisa que el acceso todavía no está conectado.]

## [23/11] · [Iconos, logo transparente y fotos]
Criterio: [usar los iconos de Google, Apple e Instagram mostrados en la referencia; quitar el fondo del logo y cambiar las fotos de “Nosotros” manteniendo el tratamiento visual. ✅]
Aprendido: [el logo ahora tiene transparencia real; los iconos son SVG vectoriales; las tres fotos del collage muestran escenas de escucha, vinilos y exploración musical. Se mantuvo la composición y el tono de color existentes.]

## [23/11] · [Un único botón principal]
Criterio: [unir “UNLOOP — Break the listening loop” y “Encuentra tu próximo loop” en una sola caja azul que lleve a la encuesta. ✅]
Aprendido: [el mensaje de marca y la llamada a la acción forman ahora un único enlace visual hacia la encuesta; se eliminó la segunda caja azul.]

## [23/11] · [Paleta y encuesta]
Criterio: [recuperar las imágenes anteriores de “Nosotros”, unificar los acentos con la paleta de la onda y probar un formato distinto para la encuesta. ✅]
Aprendido: [se recuperó el collage anterior; los acentos ahora usan amarillo, naranja, rosa, lila y azul. La encuesta mantiene sus preguntas y pasos, pero pasa de una tarjeta compacta a una composición amplia con opciones en mosaico.]

## [23/11] · [Tipografía Crossover y repeat]
Criterio: [poner en blanco el texto de la tarjeta Crossover y dar a “repeat” un degradado rainbow como la onda principal. ✅]
Aprendido: [Crossover conserva su fondo amarillo con texto blanco sombreado; “repeat” usa el degradado amarillo, naranja, rosa, lila y azul de UNLOOP.]

## [23/11] · [Interacción de tarjetas y encuesta]
Criterio: [usar el logo real en el pie, hacer más grandes y desplegables los niveles de descubrimiento, animar y enlazar las fotos de Nosotros, retirar adornos y dar más juego visual a la encuesta. ✅]
Aprendido: [las tarjetas explican su nivel al abrirse; Crossover pasa a lila dentro de la paleta y mantiene texto blanco; las fotos se mueven, crecen al pasar el cursor y llevan a Descubre; la encuesta suma idioma como quinta pregunta y una onda rainbow.]

## [23/11] · [Cuenta y conexión musical]
Criterio: [preparar el acceso con Spotify, guardar loops como playlists privadas, crear nuevos loops a partir de artistas más escuchados, mostrar lanzamientos recientes y permitir buscar conciertos por ciudad.]
Aprendido: [se añadió conexión OAuth PKCE en el navegador, almacenamiento de loops en playlists privadas de Spotify, lectura de artistas y lanzamientos, creación de loops por estilos, y búsqueda de conciertos con Ticketmaster. Falta añadir el Client ID de Spotify y la API key de Ticketmaster en config.js para activar las conexiones; Ticketmaster requiere además una clave y permiso de acceso.] 

## [04/11] · [Preparar las instrucciones para diseñar la encuesta]
Criterio: [definir una petición clara para crear una encuesta que recoja los gustos musicales de los usuarios, sin depender de Spotify y teniendo en cuenta los tres niveles de descubrimiento. 1 vuelta. ✅. [✅ / ❌]
Aprendido: [antes de diseñar la encuesta, hay que definir qué información necesitamos recoger y cómo se utilizará para orientar los descubrimientos. No debemos dar por hecho que tenemos acceso al historial musical de los usuarios.].

## [23/11] · [Ajustes de Descubre y encuesta]
Criterio: [hacer más visibles los tres niveles en escritorio, sustituir la tarjeta amarilla por un color de la onda, mantener solo la estrella de Out of Comfort, enlazar y animar las fotos, desplegar más información al abrir cada nivel y dar más ritmo visual a la encuesta. ✅]
Aprendido: [las tarjetas crecen en pantallas grandes y muestran su explicación al abrirlas; las fotos flotan y enlazan con Descubre; la encuesta suma una onda animada en la paleta UNLOOP y se retiran los adornos gráficos que no encajan.]

## [23/11] · [Espaciado y ondas]
Criterio: [dar más aire a la página, separar la onda principal del botón, cambiar la foto de “Lo que ya conoces”, quitar la onda decorativa de la encuesta y repetir en el pie la onda animada de portada. ✅]
Aprendido: [aumentar espacios y tamaños por sección aclara la lectura sin cambiar la estructura; compartir la onda de portada en el pie mantiene la identidad visual más coherente que añadir otro dibujo.]

## [23/11] · [Despliegue de niveles]
Criterio: [abrir un solo nivel de “Descubre a tu manera” cada vez y mantener los otros cuadrados en su tamaño original. ✅]
Aprendido: [las tarjetas de niveles deben funcionar como un acordeón exclusivo y alinearse al inicio para que el contenido abierto no estire las tarjetas vecinas.]

## [23/11] · [Frase de portada]
Criterio: [cambiar la pregunta principal por “¿POR QUÉ TENIENDO ACCESO A TANTA DIVERSIDAD MUSICAL, SEGUIMOS ESCUCHANDO LO QUE YA CONOCEMOS?”. ✅]
Aprendido: [mantener literalmente la pregunta central elegida para UNLOOP en la portada.]

## [23/11] · [Código y documentos por scrolls]
Criterio: [ordenar el código de la página única por secciones y actualizar SOUL.md, CONTEXT.md e INSTRUCTIONS.md sin cambiar su estructura base. ✅]
Aprendido: [las secciones de scroll se identifican en el HTML; los estilos están en style.css y el JavaScript mantiene sus interacciones separadas por función. El registro conserva su formato y añade un mapa breve de secciones.]

## [23/11] · [Espaciado de portada]
Criterio: [presentar la pregunta en cuatro líneas exactas y separar visualmente el titular, el botón y la onda. ✅]
Aprendido: [fijar cada línea y reservar espacio vertical evita que el contenido se amontone o se cruce en distintas pantallas.]

## [25/11] · [Fichas del loop]
Criterio: [crear una ficha por cada sección de scroll trabajada, con las decisiones de Alejandra y Codex y quién verifica el resultado. ✅]
Aprendido: [las fichas documentan el alcance de las decisiones de Codex y dejan la validación visual y de contenido en manos de Alejandra; Codex comprueba comportamiento y publicación.]

## [25/11] · [Encuesta primero y menú principal]
Criterio: [poner la encuesta al inicio, ordenar el resto según prioridad para quien visita la web y rehacer el menú desplegable a pantalla completa siguiendo las referencias. ✅]
Aprendido: [la primera sección visible ahora es la encuesta; después se presentan la pregunta y la identidad de UNLOOP, el origen del proyecto y los tres niveles de descubrimiento. El menú abre una navegación oscura de pantalla completa con destinos grandes, números, flechas y acceso prioritario a la encuesta. Sus estilos y comportamiento quedan en menu.css y menu.js.]

## [25/11] · [Orden de portada y encuesta]
Criterio: [mantener la pregunta de UNLOOP en la primera pantalla y dejar la encuesta en el segundo scroll; el único botón azul dice «Encuentra tu próximo loop» y lleva a la encuesta. Mejorar el icono de Spotify en el acceso. ✅]
Aprendido: [la portada vuelve a abrir la página y presenta primero la pregunta; la encuesta queda justo después. El menú refleja Inicio (01) y Encuesta (02). El acceso a Spotify usa un icono más reconocible en una pastilla oscura para separarlo del fondo verde.]

## [25/11] · [Acceso, encuesta y Spotify]
Criterio: [preparar correo, Google, Apple e Instagram con acceso real; consultar canciones de catálogo desde la encuesta y guardar los loops en Spotify. ✅ código preparado · pendiente configuración externa]
Aprendido: [Supabase Auth gestiona el acceso por correo y redes; Spotify OAuth PKCE permite guardar canciones como playlists o añadirlas a una existente. La encuesta usa catálogos reales y guarda localmente sus respuestas para loops posteriores. Por las condiciones de Spotify no se leen playlists para perfilar gustos ni se consulta el top de artistas. Faltan el Client ID de Spotify y el proyecto/proveedores de Supabase; para probar Google, Apple e Instagram también hacen falta sus credenciales de proveedor.]

## [25/11] · [Corrección final de portada e icono]
Criterio: [dejar clara la secuencia de la web en el código: pregunta en el primer scroll, encuesta en el segundo; hacer reconocible el icono de Spotify junto al acceso. ✅]
Aprendido: [la encuesta debe ser el destino del único botón azul, no el contenido inicial. El botón de Spotify se inserta junto al acceso y usa el símbolo verde con ondas negras sobre carbón. Para que inicien sesión Google y Apple falta configurar el proyecto y los proveedores de Supabase; para conectar Spotify falta el Client ID.]


## [25/11] · [Resultado visual y recomendaciones de la encuesta]
Criterio: [Al terminar la encuesta, mostrar canciones, álbumes y artistas para explorar, usando los gustos compartidos y una composición de portadas inspirada en la referencia, adaptada a la paleta de UNLOOP. ✅]
Aprendido: [La búsqueda usa el catálogo público de música y ajusta términos con artistas favoritos, géneros, idioma, mood y distancia de descubrimiento; excluye los artistas que la persona ya escucha. El resultado ofrece portadas, enlaces y controles de vista previa cuando hay fragmento disponible. Spotify sigue siendo opcional para recomendar y requiere Client ID para guardar en playlist.]

## [25/11] · [Afinar relevancia de recomendaciones]
Criterio: [Evitar resultados que solo coincidan con palabras sueltas del mood y mostrar música coherente con el género elegido y el artista semilla. ✅]
Aprendido: [El catálogo puede devolver resultados literales o de otros géneros. La encuesta ahora prioriza los géneros elegidos y cercanos según el nivel de descubrimiento, usa los géneros de artistas favoritos como semillas y descarta resultados fuera de esa afinidad antes de presentar canciones, álbumes y artistas.]

## [25/11] · [Depuración de catálogo]
Criterio: [Evitar artistas de relleno o álbumes sin relación con la elección musical y recomendar intérpretes que aparezcan en las canciones o álbumes sugeridos. ✅]
Aprendido: [Las búsquedas de artistas por palabras clave pueden devolver páginas genéricas del catálogo. UNLOOP construye esa sección desde intérpretes acreditados en resultados musicales relevantes y descarta registros sin género identificable o fuera de los géneros permitidos para cada nivel.] 

## [25/11] · [Selección de álbumes]
Criterio: [Separar el mood y el idioma de la búsqueda de álbumes, y mostrar álbumes completos relacionados con los estilos, no compilaciones genéricas o singles. ✅]
Aprendido: [Cada tipo de recomendación necesita sus propios filtros: mood e idioma enriquecen la búsqueda de canciones; las portadas de álbum se seleccionan por género, artista y nivel de exploración.] 

## [25/11] · [Idioma y álbumes]
Criterio: [Aplicar la preferencia de idioma también a la búsqueda de álbumes y evitar compilaciones sin un artista recomendado concreto. ✅]
Aprendido: [La encuesta lleva idioma a la consulta de canciones y álbumes; además, excluye singles y recopilaciones en la sección de álbumes para reservarla a discos que se puedan explorar como álbumes.] 

## [25/11] · [Cierre visible del resultado]
Criterio: [Al terminar la encuesta, mostrar el comienzo de las recomendaciones con el titular entero, y respetar mejor el mercado correspondiente al idioma seleccionado. ✅]
Aprendido: [La búsqueda en catálogo usa la tienda de EE. UU. si se elige únicamente inglés y la española para las demás combinaciones; el resultado se desplaza hasta su título y las miniaturas usan la URL de portada original del catálogo.] 

## [25/11] · [Encuestas express, idioma y recorrido]
Criterio: [Mantener la portada intacta, añadir una encuesta breve por nivel de descubrimiento, vistas previas y guardado en playlist; ofrecer interfaz ES/EN y avance con Enter. ✅ código preparado]
Aprendido: [Las tres encuestas usan la búsqueda de catálogo existente con el nivel correspondiente y preferencias elegidas, y muestran sus propias canciones, álbumes, artistas y controles de audio. El selector traduce los textos de interfaz y conserva la preferencia local. El orden sigue siendo portada, encuesta principal, Descubre y Nosotros. Para guardar en Spotify todavía falta el Client ID; verificar la página publicada después de desplegar.]

## [25/11] · [Estudio UNLOOP y método]
Criterio: [Ampliar el recorrido con cartas visuales apiladas que abran la encuesta del nivel elegido, explicar el funcionamiento en tres pasos y presentar las canciones como una selección en arco con un reproductor integrado debajo. ✅]
Aprendido: [La fila de recomendaciones destaca la canción seleccionada y sincroniza la portada central con los controles de fragmento. El Estudio UNLOOP permite elegir Familiar Territory, Crossover u Out of Comfort y abre la encuesta correspondiente. El bloque «Cómo funciona» explica respuestas, selección musical y escucha; se añadieron al menú y al mapa de scrolls. La composición deja espacio clicable para activar cada carta por separado.]

## [25/11] · [Lectura de portada en móvil]
Criterio: [Mantener la pregunta de portada completa en cuatro líneas sin recorte en pantallas estrechas. ✅]
Aprendido: [La tipografía necesita un tamaño fluido específico para móvil; una regla final en la hoja de estilos reduce el tamaño en ese ancho sin alterar la composición de escritorio.]

## [09/12] · [Portada breve, páginas de detalle y Spotify]
Criterio: [Conservar la pregunta y la encuesta en el primer recorrido; resumir los apartados de portada y abrir páginas propias desde el menú. Añadir auras rainbow, mapa navegable, información de géneros, novedades y un estudio de playlists. ✅ código actualizado; Spotify pendiente de Client ID]
Aprendido: [Las páginas Descubre, Cómo funciona, Sobre el proyecto, Novedades y Estudio amplían el contenido sin alargar la portada. Las recomendaciones se consultan en Spotify y los reproductores se enlazan con Spotify; para generar resultados hace falta Client ID y autorización. El estudio reordena canciones y crea una playlist para seguir con Mix desde Spotify; las transiciones no se procesan en UNLOOP. Las fotos nuevas toman como referencia la luz naranja y el movimiento de las capturas.]

## [09/12] · [Menú navegable y portada concisa]
Criterio: [Mantener la portada centrada en la pregunta y la encuesta; abrir las páginas desarrolladas desde el menú hamburguesa y facilitar el acceso desde una barra inferior. ✅]
Aprendido: [El menú ahora usa un único control para abrir/cerrar y organiza sus destinos en columnas con descripciones. La portada conserva solo inicio y encuesta; los detalles están en páginas separadas. La barra inferior permite saltar a encuesta, Descubre, Novedades y Estudio. La conexión de Spotify y los accesos Google/Apple siguen pendientes de sus credenciales externas; Apple ID es autenticación, Apple Music requiere una integración musical aparte.]

## [09/12] · [Navegación bajo la cabecera]
Criterio: [Mover Inicio, Encuesta, Descubre, Novedades y Mezcla bajo la cabecera, junto al idioma, el acceso y el botón de tres barras. ✅]
Aprendido: [La barra de accesos queda fija bajo la cabecera en escritorio y móvil; al abrir el menú de columnas se oculta para evitar que se solape con el panel.]

## [14/12] · [Paleta de la memoria Figma]
Criterio: [Aplicar a las rutas de Descubre el significado cromático de la memoria: familiar en cálidos, cruce en rosa/lila y exploración en azul; mantener la portada y estructura existentes. ✅]
Aprendido: [La guía ya se reflejaba en la onda y en las tarjetas; se precisó el color del aura por ruta y se sustituyeron acentos heredados verdes/turquesa en encuesta y resultados. El enlace de Claude requiere inicio de sesión, así que su diseño no se pudo consultar y no se tomó como una referencia visual verificable.]

## [14/12] · [Implementación de los frames de Figma]
Criterio: [Usar los frames y sus anotaciones como especificación de las pantallas reales, incluida la secuencia de encuesta y resultados. ✅]
Aprendido: [Se incorporó la entrada de círculos que desaparecen, el recorrido de cinco pasos en orden artistas, estilos, energía, idioma y distancia, y una barra de distancia sincronizada con los niveles de descubrimiento. La composición de cartas conserva enlaces, guardado local y escucha de Spotify cuando hay conexión.]

## [14/12] · [Ajuste a las capturas actuales de Figma]
Criterio: [Reproducir la cabecera, portada, tarjetas de encuesta y resultados que aparecen en las capturas actuales de la web en Figma; conectar las tarjetas con sus encuestas. ✅]
Aprendido: [La portada ahora muestra la navegación en píldora, el titular y la pregunta con dos CTA y la onda abajo. Encuestas presenta los tres formatos, sus métricas y los resultados guardados; la encuesta de descubrimiento y las dos rápidas tienen preguntas y rutas de catálogo propias.]

## [14/12] · [Movimiento e interacción de «¿Qué te apetece hoy?»]
Criterio: [Hacer la web más dinámica con movimiento suave inspirado en la navegación de producto de Apple, y terminar la encuesta de mood. ✅]
Aprendido: [La onda responde al cursor; las tarjetas entran al aparecer en pantalla y reaccionan al puntero; elecciones y portadas tienen estados claros. «¿Qué te apetece hoy?» valida género y mood y busca en Spotify una selección de cruce basada en ambos, con idioma opcional. Se conserva la reducción de movimiento del dispositivo.]

## [14/12] · [Círculos de entrada y menú flotante]
Criterio: [Añadir al inicio la retícula de círculos de colores, su disolución y la entrada del menú que muestran las capturas de Figma. ✅]
Aprendido: [El mosaico de círculos y el logo aparecen en cada carga y se disuelven en torno a 1,5 s; el menú baja desde arriba al finalizar. La onda sigue animada y se respeta la preferencia del dispositivo por reducir movimiento.]

## [14/12] · [Retícula a pantalla completa y conexión Spotify]
Criterio: [Hacer que las bolas ocupen toda la pantalla y se apaguen/desvanezcan como en las nuevas referencias; añadir el Client ID proporcionado a la configuración pública de Spotify. ✅ código actualizado · registro externo pendiente]
Aprendido: [La retícula adapta sus filas y columnas a la proporción del viewport; los círculos llenan la pantalla, se reducen y pierden brillo antes de desaparecer para dar paso al menú. El Client ID ya está en `config.js` y la web usa OAuth PKCE; falta registrar en Spotify for Developers la URL de retorno exacta de GitHub Pages para completar el acceso.]

## [14/12] · [Ajuste de la entrada de círculos]
Criterio: [Corregir la entrada para que las bolas cubran la pantalla completa y se desvanezcan sin mostrar el logo. ✅]
Aprendido: [La retícula ahora usa círculos dimensionados para cubrir posibles huecos según la proporción del viewport; la animación termina con opacidad cero y después desvanece la capa completa. Se retiró el logo de la secuencia de entrada.]

## [14/12] · [Estudio para mezclar canciones]
Criterio: [Cambiar el tocadiscos para poder combinar canciones elegidas de encuestas, playlists de Spotify y búsquedas libres; acercar la gráfica a las referencias de platos, con la identidad UNLOOP. ✅]
Aprendido: [La selección se construye pista a pista desde tres fuentes; se puede preescuchar, reordenar y quitar canciones antes de crear una playlist privada. Los tres platos y el cruce de color organizan la experiencia visual. El audio/transiciones se ajustan en Spotify Mix, no desde los controles gráficos de UNLOOP.]

## [15/12] · [Encuesta principal desbloqueada]
Criterio: [Que el primer paso de la encuesta («¿Qué artistas tienes en repeat?») deje avanzar y que el campo sugiera artistas al escribir. ✅]
Aprendido: [La portada cargaba `artist-autocomplete.js` y `prototipo.css`, que no estaban en el repositorio; sin el primero la encuesta se paraba en el paso 1 y la encuesta rápida «¿Cuánto repites?» daba error. Se añadió el archivo: lee los artistas escritos y muestra sugerencias (del catálogo de Spotify con la cuenta conectada; si no, una lista breve). Enter añade el artista escrito y, con el campo vacío, pasa a la siguiente pregunta. Se quitó el enlace a `prototipo.css`. `artistas.html` sigue sin su `artistas.js` y no está enlazada desde ninguna página.]

## [15/12] · [Orden del repositorio]
Criterio: [Aplicar la corrección del profesor: JavaScript en `javascript/`, CSS en `css/` y `.md` con función clara, sin cambiar el formato de las fichas. ✅]
Aprendido: [Se movieron los diez `.js` y los cinco `.css` y se actualizaron sus rutas en todas las páginas; se revisaron en ordenador y móvil sin archivos que falten. Se borraron `logo.md` (un registro de sesiones antiguo, sustituido por LOG.md), la carpeta con copias antiguas de las fichas y `artistas.html` (vacía y sin enlaces). El README incluye ahora la estructura de carpetas.]

## [15/12] · [Estética de Figma y apartados completos]
Criterio: [Seguir las capturas de la memoria de Figma y completar Encuestas, Tocadiscos y Novedades. ✅ · registro de la URL en Spotify pendiente]
Aprendido: [La web se reunió en `index.html`, `css/unloop.css` y `javascript/unloop.js` con la composición de las capturas; logo e icono de Spotify pasan a `assets/`. Se retiraron las páginas anteriores (Descubre, Cómo funciona, Sobre el proyecto, Novedades y Estudio) y su código. Novedades añade «Sigue a un artista», Bandsintown y un bloque de noticias y vídeos; Novedades entra en el menú principal. Revisado en ordenador, tableta y móvil sin errores. El inicio de sesión con Spotify necesita que la URL de la web esté en Redirect URIs.]

## [15/12] · [Sobre UNLOOP e Investigación con la memoria]
Criterio: [Rellenar las partes vacías con la información necesaria de la memoria de Figma, sin pasar toda la memoria a la web. ✅]
Aprendido: [En Sobre UNLOOP se añadieron la idea (concepto e hipótesis, bucle, zona de confort y mapa musical), qué quiero que sienta, piense y haga quien la usa, «Si UNLOOP fuera una persona» (misión, villano, superpoder, personas a salvar, kriptonita y personalidad) y cómo habla UNLOOP. En Investigación se añadieron cómo analicé los datos, sus límites y cómo paso de los datos a la web. Se quitaron un bloque vacío y un hueco bajo los títulos. Revisado en ordenador y móvil sin errores.]

## [15/12] · [Orden por relevancia y espacio bajo el menú]
Criterio: [Ordenar la portada y los menús por relevancia (Encuestas, Tocadiscos, Novedades y después lo demás) y separar el título de la portada del menú superior. ✅]
Aprendido: [La portada sigue ahora este orden: título, Encuestas (las tres encuestas), Tocadiscos, Novedades, Cómo funciona, Tres niveles, Hoy en UNLOOP y Explora. En el menú desplegable Novedades pasa a ser el apartado 03, antes de Explorar y Sobre UNLOOP. El título empieza al menos 44 px por debajo del menú en móvil y 66 px en ordenador; en móviles pequeños se oculta el botón «Empezar» del menú para que no tape el logo. Revisado en nueve tamaños de pantalla.]

## [15/12] · [Entrada, Spotify, Apple Music, Amazon Music y Excel compartido]
Criterio: [Bolas fijas durante la entrada, tres opciones visibles (regístrate, inicia sesión, anónimo), conexión con la música de cada persona y Excel compartido que mejore las recomendaciones. ✅ · falta conectar la hoja de Google y registrar la URL en Spotify]
Aprendido: [La ventana de entrada muestra primero «Conecta tu música» (Spotify, Apple Music, Amazon Music), después Regístrate e Inicia sesión, y el aviso de anónimo a la vista. Spotify se conecta de verdad y ahora también lee las canciones más escuchadas; como Spotify ya no da el email, se pide aparte. Apple Music y Amazon Music no dejan conectar cuentas desde otras webs: se registra a la persona y se la lleva a subir su historial, y se quitaron las simulaciones de conexión. Los registros, encuestas, Mi lista, «Ya lo conozco» y el historial se envían a una hoja de Google Sheets (`google-sheets/registros.gs`); la web solo recibe recuentos anónimos y sube los artistas que más gente guarda. Probado con una hoja simulada: una fila por persona, sin duplicados.]

## [15/12] · [Tocadiscos tipo estudio y guía de encuestas]
Criterio: [Rehacer el tocadiscos con la estética de UNLOOP, que el brazo ponga y pare la música, que los vinilos hagan algo visible, que se vea el nombre de la canción y que tenga muchas cosas para hacer; quitar las cifras de Encuestas. ✅]
Aprendido: [El panel gris claro no encajaba con la web; ahora es oscuro, en cajas numeradas del 1 al 6. El brazo se arrastra: sobre el disco suena, fuera se para con un frenazo de vinilo, y avanza con la canción. Los vinilos (Negro, Rayas, Arcoíris, Rosa y Transparente) cambian el disco entero con un destello; antes la carátula los tapaba. «Ahora suena» muestra la canción y el artista en grande, con barra de progreso y visualización del sonido. Se añadieron los efectos Graves, Sala y Teléfono, ocho pads (teclas 1 a 8), una caja de ritmos de 16 pasos y la grabación de la mezcla. En Encuestas, las cifras se cambiaron por una guía de por cuál empezar. Probado en ordenador y móvil sin errores.]

## [15/12] · [Spotify en Novedades, lanzamientos sin login y fotos de artistas]
Criterio: [Que conectar Spotify funcione también desde Novedades, que Novedades enseñe lanzamientos reales y que los artistas tengan fotos que encajen con la estética. ✅ · falta conectar la hoja de Google]
Aprendido: [En modo anónimo, al volver de Spotify la web no recogía la conexión; ahora se recoge en todos los casos y los errores salen en la propia página de Novedades (por ejemplo, si falta la URL en Redirect URIs). Los lanzamientos se sacan del catálogo público de Apple Music sin iniciar sesión; con Spotify se usan los de Spotify. Las fotos vienen de Deezer solo si el nombre coincide exactamente, y se muestran en blanco y negro teñidas con dos colores de la paleta y con una bola encima. Se borró FICHAS-LOOP.md porque repetía INSTRUCTIONS y LOG.]

## [15/12] · [Mesa de DJ con dos platos, Novedades por canción y hoja conectada]
Criterio: [Tocadiscos más completo e intuitivo, con mezcla que funcione bien; Novedades que lleve a la canción; conectar la hoja de Google Sheets. ✅]
Aprendido: [La mezcla fallaba porque solo había un plato: ahora hay dos (A y B) con su propia cadena de sonido. Cada plato tiene barra de avance, brazo que también mueve la canción, bucle de 2 s, tres memorias, velocidad con opción de mantener el tono, «Igualar» y scratch. La mesa tiene ecualizador de tres bandas, filtro y volumen por plato, crossfader, «Mezclar al otro plato» (8 s) y Auto DJ. La lista carga cada canción en A o en B. Novedades busca la canción más reciente de cada lanzamiento: se escucha ahí, se abre en Spotify o Apple Music (o directamente en Spotify si está conectado) o se lleva al tocadiscos. Se corrigió que «Descargar mi mezcla» saliera sin grabar y que el estudio se saliera de la pantalla en móvil. La web ya envía los datos a la hoja de Google Sheets. Probado con canciones de prueba: carga, mezcla, barra, bucle, memorias, ecualizador, brazo y Auto DJ.]

## [15/12] · [Móvil, iPad, ventanas estrechas y tocadiscos sencillo]
Criterio: [Web usable en móvil, iPad y ordenador y al estrechar la ventana; plato A que suene; tocadiscos más fácil y explicado. ✅ · comprobar en Safari con canciones reales]
Aprendido: [Se revisaron todas las páginas en 12 tamaños (de 320 a 1920 px, iPad en vertical y horizontal). Se corrigieron un título y una caja de pasos que se salían en móviles pequeños, los botones de los platos que se partían en dos líneas, las bolas de la entrada que no se recalculaban al cambiar el tamaño de la ventana, y se añadió el aviso «Desliza» en los mapas. El plato no sonaba porque la canción empezaba después de buscarla y Safari bloquea el audio que no arranca con el clic: ahora cada plato prepara su reproductor en el momento del clic y, si el navegador no deja pasar la canción por los efectos, usa un reproductor simple. El tocadiscos tiene una guía de tres pasos, la lista de canciones va primero y los controles avanzados se esconden tras «Más controles».]

## [15/12] · [Fotos en todas las fichas y nuevo mapa de géneros]
Criterio: [Que todas las fichas de artista (Familiar, Crossover, Out of Comfort, Géneros, Mi lista, Novedades) tengan foto y que el mapa de géneros sea mucho más bonito. ✅ · comprobar las fotos en el navegador real]
Aprendido: [En el navegador real no salían fotos porque Deezer no respondía y se guardaba como «sin foto». Ahora, si Deezer falla, se busca en Wikipedia en inglés y en español, aceptando solo la página cuyo título es el nombre del artista (no su discografía ni un disco), y se vacía la memoria antigua de fotos para volver a buscarlas. El mapa se rehízo: bolas con degradado como las de la entrada, nombres en etiquetas que no se pisan, líneas finas entre cada género y sus dos vecinos, y anillos que marcan qué queda cerca, a medio camino o lejos del género elegido. Se puede usar con teclado.]

## [15/12] · [Inicio de sesión real, entrada solo con Spotify y mesa más compacta]
Criterio: [Que iniciar sesión funcione de verdad, que Spotify funcione, quitar de la entrada lo que no funciona (Apple Music, Amazon Music), cambiar la frase de la entrada, que la mesa de mezclas no sea más larga que los platos y quitar las rayas de las tarjetas de colores. ✅ · falta probar Spotify con una cuenta autorizada]
Aprendido: [«Inicia sesión» solo encontraba cuentas creadas en el mismo navegador. Ahora el registro pide contraseña (se guarda cifrada) y, si la cuenta no está en ese navegador, se comprueba en la hoja de Google, que devuelve los datos de la persona: se puede entrar desde el móvil o desde otro ordenador. Probado: contraseña corta, contraseña incorrecta, email que no existe y entrada desde otro navegador. Con Spotify se comprobó en Chrome que la app y la dirección de la web están bien configuradas; si falla al volver es porque la cuenta no está añadida en User Management de Spotify for Developers (la app está en modo de prueba), y la web ahora lo explica. Efectos y vinilos pasan a una fila bajo los platos, así las tres columnas miden lo mismo. Las tarjetas vacías muestran cuántas preguntas tiene cada encuesta en vez de una raya.]

## [15/12] · [Contraseña con sentido y dónde se guardan los registros]
Criterio: [Que el inicio de sesión explique la contraseña y que los registros se vean en el Excel. ✅]
Aprendido: [Los registros sí llegaban a la hoja, pero a la pestaña «Registros», no a «Hoja 1», que es la que se abre primero. En el registro ahora pone «Crea una contraseña», e iniciar sesión explica que quien se registró sin contraseña o con Spotify puede escribir una nueva y se guarda. Se añade un enlace «¿No tienes cuenta? Regístrate».]

## [15/12] · [Portadas de las canciones en un solo color]
Criterio: [Que la lista del tocadiscos y el buscador enseñen la portada de cada canción, tratada con un color de la web, en vez de un cuadrado negro. ✅]
Aprendido: [La portada no salía porque se escribía dentro de un atributo style con comillas dobles y el HTML se cortaba. Ahora es una imagen: se pasa a blanco y negro con más contraste y se tiñe con un solo color de la paleta (morado, rosa, azul o naranja), como la referencia de «Personas a salvar». Si no hay portada, se ve la bola de color.]

## [16/12] · [Investigación con más color y fotos de los referentes]
Criterio: [Que «De dónde sale todo esto» tenga más color siguiendo la estética de la web y que cada referente lleve su imagen del Figma. ✅]
Aprendido: [Las cinco imágenes se sacaron de la capa «Imagen» de cada referente abierto en el Figma (memoria UNLOOP) y se guardan en assets/referentes. Cada referente es ahora una tarjeta con su imagen dentro de un disco de un color de la paleta, como en el Figma, alternando lado. «Qué me llevo y qué no» despliega lo que me interesa, lo que no usaría y mi conclusión. Se añaden bolas de colores bajo el título, cifras en colores, una marca de color en cada bloque y la cita sobre un degradado lila-rosa.]

## [16/12] · [Scroll sin huecos y «Sobre UNLOOP» más corto]
Criterio: [Que al bajar esté todo, sin huecos vacíos ni contenido escondido a los lados, que el menú lleve directamente a cada apartado y que «Sobre UNLOOP» no sea un copia y pega de la memoria. ✅]
Aprendido: [Los huecos venían de que la cabecera de cada página ocupaba toda la pantalla aunque tuviera poco texto, y de márgenes muy grandes entre secciones; ahora son más ajustados. Al cambiar de página, la web subía con desplazamiento suave desde donde estabas y parecía quedarse a medias; ahora sube al instante. Las filas que se deslizaban de lado pasan a ser una cuadrícula con «Ver más», el mapa de resultados se ajusta al ancho y el mapa de géneros se pone en vertical en móvil. Cada bloque aparece con una animación suave al llegar a él (no se anima si la persona tiene activado reducir el movimiento). En «Sobre UNLOOP» se quitan las 4 preguntas, «Qué quiero que pase», la persona (misión, villano…) y el tono de voz; queda la idea contada en dos párrafos.]

## [16/12] · [Fotos en todas partes y espaciado del Figma en el tocadiscos]
Criterio: [Que todas las canciones tengan portada y todos los artistas foto, sobre todo en el tocadiscos; que el texto de pads y efectos no se salga y que nada quede pegado, con el espaciado del Figma. ✅ · comprobar en el navegador real]
Aprendido: [Algunas canciones se quedaban sin portada porque solo se guardaba si tenían muestra de audio y solo se buscaban las 16 primeras de la lista: ahora se buscan todas y la portada se guarda siempre. Para los artistas, Wikipedia se busca primero por el nombre exacto (fallaban Taylor Swift, Bad Bunny…) y, si no hay foto, se usa la portada de su canción más conocida, así que siempre hay imagen. En el plato, la portada es más grande. El espaciado sigue el Figma: múltiplos de 8, 24 px entre tarjetas y 120 px entre secciones en ordenador (64 en móvil). Los pads y efectos tienen el texto ajustado a su tamaño.]

## [16/12] · [Script de la hoja actualizado y fichas al día]
Criterio: [Que el inicio de sesión funcione desde cualquier dispositivo y que las fichas recojan los cambios. ✅]
Aprendido: [El script nuevo de google-sheets/registros.gs se pegó en Apps Script y se publicó como versión 2 de la misma implementación, así la URL no cambia. Se comprobó que responde al inicio de sesión. CONTEXT, INSTRUCTIONS, SOUL y README se actualizan con los cambios del 16/12 sin cambiar su estructura.]

## [16/12] · [Interacción al estilo Apple]
Criterio: [Más interacción siguiendo el Figma: discos, formas redondas, onda que no para y tarjetas que se enderezan al pasar por encima. ✅]
Aprendido: [«Cómo funciona» y «Tres niveles» se unen en una escena fija de tres pantallas de alto: el vinilo gira con el scroll y al arrastrarlo, aparece el bucle y después los tres anillos con tus artistas (o unos de ejemplo). En el móvil, deslizar en vertical sigue bajando la página y deslizar de lado gira el disco. La portada se aleja al bajar, las tarjetas se inclinan siguiendo el cursor, las cifras cuentan hacia arriba y las capturas de los referentes se amplían. El visor de ampliar tapaba la página aunque estuviera oculto; se corrigió antes de subirlo. Con «reducir movimiento» activado, todo se ve quieto y completo.]


## [16/12/2026] · [Portada alineada con el grafismo de Figma]
Criterio: [Seguir el lenguaje visual de la memoria Figma sin desmontar la web ni sus funciones. ✅]
Aprendido: [La paleta se limita a negro, grises cálidos y acentos naranja, amarillo, rosa, lila y azul. Se da más presencia a la tipografía Archivo Black, a la onda inferior y a las formas redondas, con la navegación en píldora y las tarjetas oscuras del sistema visual. En la portada se añaden tres círculos con movimiento suave, separados del titular, y la secuencia de entrada llena la pantalla y se desvanece sin logotipo. Se conservan el contenido y los enlaces existentes. La comprobación visual en navegadores aún queda pendiente.]

## [16/12] · [Disco de géneros y fotos que no fallan]
Criterio: [Rehacer el mapa de géneros para que combine con el Figma y sea interactivo, y asegurar las fotos de artistas. ✅]
Aprendido: [El mapa ahora es un disco: el género elegido es la etiqueta del centro y los otros 29 van en tres surcos según su distancia (8 cerca, 10 a medio camino y 11 lejos), en la dirección en la que quedan en el mapa original. Las píldoras se separan solas si chocan, también mientras el disco gira. En el móvil el disco se estira en vertical para que quepan los nombres. Se probaron los 30 géneros en móvil, tableta y ordenador. Las fotos que faltaban en la captura eran de la versión anterior guardada en el navegador; aun así, ahora si una foto no carga se busca otra (la portada de su canción más conocida) y, si una búsqueda falla, se reintenta.]

## [16/12] · [Portada sin círculos y repaso general]
Criterio: [Quitar los círculos de color de la portada, que el título no quede bajo el menú y repasar qué funciona y qué no. ✅]
Aprendido: [Se quitan los círculos de la portada (HTML y estilos de css/figma-alignment.css) sin tocar el resto. El título se metía bajo el menú porque la portada tenía una altura fija y el contenido iba centrado; ahora el contenido se apoya abajo y deja sitio a la onda, así los botones no la pisan. Se comprobó en seis tamaños, de 320 a 1920 px. Repaso: sin errores ni enlaces rotos; encuestas, tocadiscos, novedades, entrada con contraseña y los doce tamaños de pantalla funcionan en las pruebas. Lo que queda pendiente está en «Estado» de CONTEXT.md.]

## [16/12] · [Spotify: dirección de vuelta corregida]
Criterio: [Que el botón de Spotify lleve a la página de permisos de Spotify desde cualquier parte de la web. ✅]
Aprendido: [El error «redirect_uri: Not matching configuration» no venía de la web: en Spotify for Developers la app «Unloop» solo tenía como Redirect URI la dirección de la web antigua. Se cambiaron la Redirect URI y la Website por https://alejandraserra.github.io/Alejandra-Serra--Proyecto-Personal/ y se quitó la antigua. Comprobado: Spotify ya enseña la pantalla «Permitir que Spotify se conecte a Unloop» con la cuenta aleserra. La cuenta de la autora ya está en User Management (1 de 5).]

## [16/12] · [Un solo título por página]
Criterio: [Quitar información repetida: cada apartado tenía una etiqueta pequeña con su nombre y debajo el título, que decía casi lo mismo. ✅]
Aprendido: [Se quitan las etiquetas repetidas de 12 páginas y el título baja de 80 a 48 px en ordenador (30 px en móvil). El tamaño lo marcaba css/figma-alignment.css, que se carga después de unloop.css, así que se cambió allí esa única línea. En «Sobre UNLOOP» el título ya no repite «Break the listening loop.».]

## [16/12] · [Web más directa]
Criterio: [Quitar texto innecesario en toda la web, con lo que elegí: explicaciones al pasar el ratón; fuera avisos amarillos, subtítulos de efectos, títulos y números sobrantes. ✅]
Aprendido: [Se clasificaron los textos en ayuda (cómo usar algo) y contenido (investigación, idea, respuestas, porqué de cada recomendación); solo se tocó la ayuda. Las frases de ayuda bajo los títulos quedan ocultas y su texto sale al pasar el ratón por el título, marcado con una «i»; las que cambia el código (Novedades, Explorar) se siguen actualizando. Se quitan cinco avisos de modo anónimo (queda el de la entrada y el aviso del menú), «Mesa de mezclas», «Plato vacío · Carga una canción…», «Arrastra el brazo al disco», los números 1 a 5, los subtítulos de los efectos y las pistas amarillas del tocadiscos (los errores, como sonido bloqueado, siguen saliendo). Auto DJ, crossfader, ecualizador, pads, ritmo y grabar llevan su explicación al pasar el ratón. Tocadiscos y encuestas siguen funcionando en las pruebas.]

## [16/12] · [Unloop-it y Descubre]
Criterio: [Un nombre propio para las encuestas y juntar Novedades y Explorar en un solo apartado. ✅]
Aprendido: [Elegí «Unloop-it» para las encuestas y «Descubre» para el apartado unido. Descubre tiene un solo título y una barra de pestañas (Novedades, Artistas, Géneros, Mi lista) que marca dónde estás; cada pestaña sigue teniendo su propia dirección, así los enlaces antiguos funcionan. El menú pasa de cinco a cuatro apartados y el desplegable se renumera (01 a 04). En el inicio, el bloque de novedades se llama Descubre y el índice final, Apartados.]

## [16/12] · [Tocadiscos directo y menos bloques en el inicio]
Criterio: [Que al pinchar en el tocadiscos se vea directamente lo importante y que el inicio tenga menos ruido. Solo lo que elegí: platos lo primero y fuera los bloques repetidos del inicio. ✅]
Aprendido: [El orden del tocadiscos pasa a ser: título, platos con la mesa, lista de canciones, efectos y vinilos, pads, ritmo y grabar, y la guía al final. Se quita el subtítulo «Pincha y mezcla», que repetía el título de la página, y queda solo el botón «+ Más controles». En el inicio se quitan «Hoy en UNLOOP» y «Apartados»; el código que rellenaba «Hoy en UNLOOP» se protege para que no dé error.]

## [16/12] · [Entrada como el Figma y portadas reales en Novedades]
Criterio: [Que la entrada combine mi referente del Figma con la web actual, sin el amarillo, y que en Novedades salgan las portadas reales de los discos de cada artista. ✅]
Aprendido: [Las portadas «raras» eran reales, pero de recopilatorios de varios artistas («Reggaetón Colombiano», «Canciones de Amor No Correspondido»), porque se cogían las canciones más recientes del artista en Apple Music sin mirar de qué disco eran. Ahora solo cuentan los discos y singles del propio artista y no se repite el mismo álbum. La entrada se rehízo con los mismos campos y funciones: tres píldoras con icono, el formulario de email aparece debajo al pulsar «Continuar con email» y «¿No tienes cuenta?» abre el registro. El aviso de entrar sin cuenta pasa a ser una frase corta en gris. El inicio de sesión se volvió a probar entero.]
Comprobado en el navegador real: el primer filtro dejaba a casi todos sin lanzamientos, porque en Apple Music las canciones recientes de artistas como Bad Bunny son casi todas de recopilatorios. Ahora se buscan primero los álbumes y singles del propio artista (Bad Bunny: «DeBÍ TiRAR MáS FOToS»; Rosalía: «LUX»; Quevedo: «EL BAIFO») y luego su canción principal; las versiones del mismo single cuentan como una.

## [16/12] · [Unloop-it más limpio y Sobre UNLOOP sin frase repetida]
Criterio: [Quitar de Unloop-it el enlace «Conecta tu app», alinear las cuatro tarjetas de «por dónde empezar» y quitar la frase de Sobre UNLOOP que repetía la pregunta de debajo. ✅]
Aprendido: [Las tarjetas se desalineaban porque unos títulos ocupan una línea y otros dos; ahora comparten filas (subgrid), así los títulos acaban a la misma altura y los textos empiezan en la misma línea. La flecha va pegada a la última palabra para que no quede sola. En Sobre UNLOOP también se quita el título visible: la pregunta grande hace de título y el título queda solo para lectores de pantalla. El enlace «Conectar mi app» también sale del submenú de Unloop-it; la página de conectar sigue existiendo desde la entrada.]

## [16/12] · [Carruseles y explicación de la web en el inicio]
Criterio: [Que artistas, álbumes y canciones se vean más grandes y menos recargados, en carrusel (sobre todo en el tocadiscos), y que al principio de la web se explique en poco texto de qué va. ✅]
Aprendido: [Un mismo carrusel con flechas sirve para cinco listas: canciones del tocadiscos, búsqueda del tocadiscos, «Esta semana en UNLOOP», «Sorpréndeme» y los lanzamientos de Novedades. Las canciones del tocadiscos pasan de filas pequeñas a tarjetas con la portada grande y los botones A y B debajo. Las flechas se esconden solas cuando todo cabe. El catálogo completo de artistas, con filtros, se queda como lista porque sirve para buscar. Debajo de la portada hay un bloque «Qué es UNLOOP» con una frase y tres pasos: Responde, Descubre y Mezcla.]

## [16/12] · [Fuera el inicio de sesión con Spotify]
Criterio: [Quitar todo lo que pide iniciar sesión o conectar con Spotify, porque en modo de prueba solo funciona con 5 cuentas. Que las canciones y los artistas sigan llevando a Spotify. ✅]
Aprendido: [Sale de la entrada («Continuar con Spotify» y su formulario), de Novedades (el aviso verde y el dato «Spotify conectado»), de «¿Cómo quieres empezar?» (ahora es «Subir mi historial de Spotify», como Apple Music y Amazon Music) y de la página de conectar, que pasa a llamarse «Sube tu historial». Se cambian los textos que hablaban de conectar Spotify (Cómo funciona, Sobre UNLOOP y la pregunta frecuente) y se borra el CSS que ya no se usa. El registro y el inicio de sesión con email se volvieron a probar y funcionan.]

## [16/12] · [Fotos en Géneros]
Criterio: [Que en Géneros salgan las fotos de los artistas, como en el resto de la web. ✅]
Aprendido: [Las fotos se buscaban un momento después del último cambio de la página. El disco de géneros gira y cambia la página sin parar, así que ese momento no llegaba nunca y no se buscaba ninguna foto. Ahora se buscan como mucho cada 150 ms aunque la página siga cambiando. Lo mismo se hace con la aparición de bloques al bajar.]

## [16/12] · [Inicio con más escenas que se mueven al bajar]
Criterio: [Llevar a más bloques del inicio la interacción del disco de «Cómo funciona»: Qué es UNLOOP, Unloop-it, Tocadiscos y Descubre. ✅]
Aprendido: [Cada bloque se mueve con el scroll de una forma distinta. En «Qué es UNLOOP», una línea de colores une los tres pasos y se van encendiendo. En Unloop-it, las tres encuestas empiezan en un montón y se abren en abanico mientras la sección se queda quieta. En el Tocadiscos, la sección también se queda quieta y pasa por los cuatro pasos: entra el vinilo, baja el brazo y gira, aparece el segundo disco con el crossfader y al final se encienden los pads al ritmo. En Descubre, una fila de artistas con su foto se desliza de lado. En el móvil, Unloop-it no se queda quieta: las tarjetas entran desde los lados. Con «reducir movimiento» todo se ve quieto. La función $$ de la web no acepta un contenedor, así que los selectores tienen que ser exactos.]

## [16/12] · [Inicio sin Descubre]
Criterio: [Quitar del inicio lo de Explorar y lo de Novedades. ✅]
Aprendido: [En el inicio las dos cosas estaban en un mismo bloque, «Descubre»: la fila de artistas y Lanzamientos, Conciertos y Noticias, con el botón «Ver novedades». Se quita el bloque entero, con su código. Descubre sigue en el menú y en «Qué es UNLOOP».]

## [16/12] · [Sin cinta de palabras y tocadiscos con aire]
Criterio: [Quitar la cinta de palabras que pasaba de lado al final de Sobre UNLOOP y dejar solo «¿Sales del bucle?». En el tocadiscos, que la caja «Graba tu mezcla» no choque con los tres pasos de debajo. ✅]
Aprendido: [La cinta sale con su código y su estilo. Entre la caja de grabar y los pasos ahora hay 24 px, como entre el resto de cajas.]

## [29/12] · [Inicio en el móvil ya no se corta]
Criterio: [Que en el móvil la página de inicio mida lo mismo que la pantalla y no se corte por los lados. ✅]
Aprendido: [Las tarjetas de Unloop-it y los discos del Tocadiscos esperan fuera de la pantalla antes de entrar, y eso hacía la página más ancha (524 px en una pantalla de 390). Ahora cada escena recorta lo que sobresale. La animación sigue igual.]

## [29/12] · [Limpieza del repositorio y datos corregidos]
Criterio: [Que la web diga lo mismo que la memoria, que CONTEXT.md cuente lo que hay ahora y que en el repositorio quede solo lo que se usa. ✅]
Aprendido: [La web decía que «la mayor parte» de mi escucha se concentra en pocos artistas, y no es verdad: Bad Bunny, Quevedo y Mora suman el 12 %. Se quita del código el inicio de sesión con Spotify, que estaba apagado, la conexión simulada, el icono de Spotify y los estilos que ya no usaba ninguna página. Se corrigen cuatro preguntas frecuentes que contaban cosas antiguas, entre ellas la de los datos: si tienes cuenta y subes tu historial, se guardan tus 15 artistas más escuchados. Para comprobar que nada cambiaba de aspecto, se compararon todas las páginas antes y después, en ordenador y en móvil.]

## [29/12] · [Sobre UNLOOP interactivo]
Criterio: [Que Sobre UNLOOP tenga la misma interacción que el inicio y deje de ser una página de tarjetas quietas. ✅]
Aprendido: [Se cambian las tarjetas de colores por cuatro escenas. Cada punto de la segunda escena es un artista de mi historial, así que el 12 % se ve en vez de leerse. En la tercera, la bola usa las mismas distancias entre géneros que los resultados de la encuesta. Los textos se acortan y los datos son los mismos. Con «reducir movimiento» las escenas se ven quietas y con todo el texto. Al borrar los estilos antiguos hay que mirar antes si los usan otras páginas: dos de ellos sí se usaban.]

## [29/12] · [Descubre interactivo]
Criterio: [Que las cuatro pestañas de Descubre tengan el mismo nivel de interacción que el inicio, en vez de fichas y listas. ✅]
Aprendido: [Había tres listas de artistas repetidas (niveles, catálogo y semana) y dos iguales de conciertos y noticias. Se juntan: el catálogo entero es un mapa que se arrastra, donde los que suenan parecido están cerca, y los conciertos y noticias salen al elegir un artista. La caja de discos es una sola pieza que se usa en Novedades, Géneros y Mi lista. Hay un único reproductor para todo Descubre, así que nunca suenan dos canciones a la vez. Se borran los estilos de las fichas antiguas y se comprueba que las demás páginas no cambian.]

## [31/12] · [Sobre UNLOOP más tranquilo]
Criterio: [Quitar los puntos sueltos por toda la pantalla, que cansaban, y la pregunta del principio. Mantener la bola que se junta. ✅]
Aprendido: [Demasiadas cosas moviéndose a la vez distraen del dato. Ahora los puntos solo aparecen formando la bola, se mueven menos con el cursor y la página empieza directamente con las 1.873 horas.]
