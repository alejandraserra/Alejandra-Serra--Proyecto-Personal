# FICHAS DEL LOOP · UNLOOP- TONA

La portada de UNLOOP mantiene secciones de scroll breves; los apartados desarrollados tienen páginas propias. Cada ficha resume el ciclo de trabajo de una sección. Alejandra decide el objetivo, el contenido y la dirección estética; Codex resuelve la implementación dentro de esos límites. Alejandra verifica si el resultado refleja lo que pidió y Codex comprueba el comportamiento y el despliegue. La decisión final sobre el diseño es de Alejandra.

## Ficha 01 · Inicio

**Objetivo:** abrir con la pregunta de UNLOOP y una única llamada a descubrir un nuevo loop.

- **Decide Alejandra:** el texto exacto en cuatro líneas, el estilo negro y blanco, la onda de colores y el texto «Encuentra tu próximo loop».
- **Decide Codex:** los tamaños y espacios de la portada, y el enlace del botón azul al segundo scroll.
- **Verifican:** Alejandra valida frase y aspecto; Codex comprueba que el botón lleve a la encuesta y que la onda no se cruce con el contenido.

## Ficha 02 · Encuesta y descubrimiento por cuenta

**Objetivo.** Obtener señales musicales concretas con pocas preguntas y conservarlas entre visitas.

- **Decide Alejandra** qué preguntas son imprescindibles, cómo se nombran las distancias y qué ejemplos ayudan a responder.
- **Implementación prevista.** Tras iniciar sesión, se consulta el perfil. Si está vacío, se abre la encuesta. Si existe, se muestran listas personalizadas de canciones y artistas. Las dos listas explican el motivo de cada recomendación. Marcar una propuesta como conocida actualiza las siguientes listas.
- **Prueba.** Dos perfiles con referencias distintas generan recomendaciones distintas. Al cambiar una respuesta cambia el resultado. Volver a iniciar sesión recupera el perfil. El recorrido está disponible sin conectar Spotify.

## Ficha · Excel general

**Objetivo.** Poder consultar en un único archivo qué información musical se ha recogido de cada cuenta.

- **Contenido.** Usuarios, Encuestas y Descubrimiento en hojas relacionadas por ID. Las preferencias se guardan en privado en cada guardado de encuesta y el Excel se genera con los datos actuales cuando lo descarga administración.
- **Prueba.** Verificar que cada fila de respuestas corresponde a su ID, que los datos de una cuenta no se sirven a otra y que el Excel general se entrega únicamente a una cuenta administradora.

## Ficha 03 · Descubre a tu manera

**Objetivo:** explicar Familiar Territory, Crossover y Out of Comfort y ofrecer una encuesta breve para cada nivel.

- **Decide Alejandra:** los nombres, el sentido de cada nivel, la paleta y que las preguntas sean amenas.
- **Decide Codex:** la página propia de Descubre, sus descripciones, mapa, información de géneros y consultas al catálogo de Spotify.
- **Verifican:** Alejandra confirma que cada resultado encaja con el nivel; Codex comprueba envío, resultados y reproductor. Guardar en Spotify requiere Client ID.

## Ficha 04 · Estudio UNLOOP

**Objetivo:** invitar a elegir visualmente una ruta y abrir la encuesta correspondiente.

- **Decide Alejandra:** la referencia de cartas apiladas, los tres niveles y la identidad negra con acentos de onda.
- **Decide Codex:** la página propia de Estudio, sus platos y controles visuales, ordenación de canciones y creación de una playlist privada en Spotify.
- **Verifican:** Alejandra confirma el aspecto y el juego; Codex comprueba selección, reordenación, guardado y adaptación móvil. Las transiciones de audio se terminan dentro de Spotify.

## Ficha 05 · Cómo funciona

**Objetivo:** explicar de forma rápida cómo UNLOOP transforma gustos en nuevos descubrimientos.

- **Decide Alejandra:** el tono sencillo, la prioridad del descubrimiento y la conexión opcional con Spotify.
- **Decide Codex:** desarrollar los tres pasos en una página propia y enlazarlos con el flujo real de encuesta, catálogo y playlist.
- **Verifican:** Alejandra revisa que la explicación sea clara; Codex contrasta el texto con el flujo de respuestas, catálogo y reproducción.

## Ficha 09 · Descubre

**Objetivo:** explicar las rutas musicales y ayudar a navegar por el proyecto.

- **Decide Alejandra:** tres niveles distintos, los estilos y el uso de la paleta de la onda.
- **Decide Codex:** auras animadas, respuestas desplegables, artistas de referencia, encuestas express y mapa con destinos enlazados.
- **Verifican:** Alejandra revisa las explicaciones y el tono visual; Codex comprueba que las rutas, géneros y enlaces sean interactivos.

## Ficha 10 · Sobre el proyecto

**Objetivo:** ampliar el origen y los datos de UNLOOP con imágenes cercanas a las referencias de luz, movimiento y vinilo.

- **Decide Alejandra:** la pregunta de investigación, la historia personal y las imágenes de inspiración.
- **Decide Codex:** el recorrido editorial, las fotografías adaptables y los datos asociados.
- **Verifican:** Alejandra confirma la historia y las imágenes; Codex comprueba carga, enlaces y diseño en pantalla estrecha.

## Ficha 11 · Novedades

**Objetivo:** ver lanzamientos y buscar conciertos de los artistas guardados en loops.

- **Decide Alejandra:** dar un espacio visible a novedades relacionadas con sus artistas.
- **Decide Codex:** consultar lanzamientos con Spotify y preparar la búsqueda de eventos por ciudad.
- **Verifican:** Alejandra confirma que la información es útil; Codex comprueba API y estados vacíos. Los conciertos requieren una clave de Ticketmaster.

## Ficha 12 · Acceso y servicios

**Objetivo:** conectar Spotify y dejar listos accesos Google/Apple de forma segura.

- **Decide Alejandra:** los métodos de acceso que quiere mostrar para su demo.
- **Decide Codex:** OAuth PKCE para Spotify y la integración de Supabase para Google/Apple; los secretos se guardan en los servicios, no en GitHub.
- **Verifican:** Alejandra prueba con sus cuentas; Codex revisa URL de retorno, permisos y claves. Faltan credenciales antes de poder completar la autenticación real.

## Ficha 06 · Nosotros

**Objetivo:** contar de dónde sale el proyecto y conectar la historia con imágenes musicales.

- **Decide Alejandra:** el relato personal, el tono y qué tipo de imágenes representan a UNLOOP.
- **Decide Codex:** la composición del collage, el recorte adaptable, el movimiento sutil y los enlaces de las imágenes.
- **Verifican:** Alejandra valida la imagen y el relato; Codex comprueba que las fotos carguen, se adapten y lleven a «Descubre».

## Ficha 07 · Mi espacio

**Objetivo:** reunir loops guardados, novedades de artistas y búsqueda de conciertos.

- **Decide Alejandra:** qué conexiones ofrecer, qué información mostrar y qué permisos son aceptables.
- **Decide Codex:** la implementación de Spotify OAuth PKCE, playlists y respuestas guardadas localmente para loops posteriores.
- **Verifican:** Alejandra revisa los resultados; Codex comprueba las respuestas de las APIs. Las canciones del usuario no se analizan para crear un perfil. Se requiere configurar las credenciales.

## Ficha 08 · Pie

**Objetivo:** cerrar la página con el logo, la onda y una vuelta clara al inicio.

- **Decide Alejandra:** mantener el logo proporcionado, la onda de portada y el tono visual del pie.
- **Decide Codex:** el tamaño adaptable del logo, la animación de la onda y la distribución de los enlaces.
- **Verifican:** Alejandra confirma que el cierre pertenece a la identidad de UNLOOP; Codex comprueba la transparencia del logo, la animación y el destino de «Volver arriba».

## Ficha 13 · Menú y accesos rápidos

**Objetivo:** mantener la portada concisa y que cualquier persona pueda llegar fácilmente a cada apartado.

- **Decide Alejandra:** conservar las tres barras, el estilo de las referencias y los accesos a páginas bajo la cabecera.
- **Decide Codex:** organizar el panel en columnas, separar los destinos en páginas y hacer que el menú abra y cierre con un único control.
- **Verifican:** Alejandra revisa que el recorrido y las etiquetas sean claros; Codex comprueba apertura, cierre, enlaces y barra superior en la web publicada.
