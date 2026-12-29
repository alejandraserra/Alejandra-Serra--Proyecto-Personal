<!--
CONTEXT.md · ¿De qué va mi proyecto y qué está decidido?
Es el mapa de tu proyecto, no su documentación: lo mínimo para que alguien que
no te conoce (persona o IA) entienda qué haces, con qué y qué está decidido.
-->

# CONTEXT · UNLOOP
Última actualización: 29/12/2026

## La pregunta
¿POR QUÉ TENIENDO ACCESO A TANTA DIVERSIDAD MUSICAL, SEGUIMOS ESCUCHANDO LO QUE YA CONOCEMOS?

## Los datos
- Fuente 1: mi historial personal de Spotify (2018–2026): 1.873 horas de escucha, 53.385 reproducciones, 7.466 canciones, 2.249 artistas y 5.078 álbumes. Bad Bunny, Quevedo y Mora suman 231,5 horas, el 12 % del total.
- Fuente 2: las tres encuestas de la web. Recogen artistas, géneros, energía, idiomas, distancia de descubrimiento, índice de bucle y mood.
- Quien crea una cuenta guarda sus respuestas en una hoja de Google Sheets. Quien entra sin cuenta no guarda nada.
- La web solo recibe de esa hoja recuentos anónimos (artistas guardados y ya conocidos) y, al iniciar sesión, los datos de la propia cuenta.

## El tono
Cercano, curioso y dinámico, sin juzgar los gustos musicales.
La web invita a usar lo conocido como punto de partida para explorar música nueva.

## Valores
Diversidad musical, curiosidad y no juzgar los gustos.

## Referentes
- Spotify Wrapped: cómo convierte los datos en una historia.
- Played y Last.fm: cómo registran la escucha en el tiempo.
- Explore My Music Listening History: cómo resume miles de reproducciones en una imagen.
- Mystats.music: cómo compara etapas.
- Contrarreferente: rankings sin contexto ni experiencia de exploración.

## Decisiones

### Idea
- UNLOOP parte de lo que ya escuchas y te propone música cada vez más lejana.
- Hay tres niveles: Familiar Territory, Crossover y Out of Comfort.
- No es un Spotify Wrapped: los datos sirven para descubrir, no para enseñar rankings.

### Web
- El menú tiene cuatro apartados: Unloop-it, Tocadiscos, Descubre y Sobre UNLOOP.
- Se entra con email y contraseña o sin cuenta. Sin cuenta se avisa de que no se guarda nada.
- Unloop-it reúne las tres encuestas: descubrimiento, «¿Cuánto repites?» y «¿Qué te apetece hoy?».
- Los resultados se colocan sobre la onda: cuanto más a la derecha, más lejos de lo que escuchas.
- El tocadiscos tiene dos platos y una mesa de mezclas. Suenan fragmentos de 30 segundos de Apple Music.
- Descubre tiene cuatro pestañas: Novedades, Artistas, Géneros y Mi lista. Cada una gira alrededor de una pieza que se toca: la caja de discos, el mapa de artistas, el disco de géneros y las cartas.
- Sobre UNLOOP cuenta el proyecto con cuatro escenas interactivas: la pregunta, los datos, los tres niveles y el cierre.
- Las explicaciones de uso salen al pasar el ratón por los títulos con una «i».

### Grafismo
- La memoria de Figma es la guía visual.
- Fondo negro, grises oscuros en las tarjetas y texto blanco. El color va en detalles pequeños.
- Naranja y amarillo son lo conocido, rosa y lila la mezcla y azul lo desconocido.
- Archivo Black para los títulos y TikTok Sans para el texto.
- Formas redondas: discos, píldoras, tarjetas de 24 px y la onda, que no para.
- Espaciado en múltiplos de 8: 24 px entre tarjetas y 120 px entre secciones.

## Hipótesis (sin comprobar)
- Partir de los gustos personales y ofrecer distintos niveles de descubrimiento puede animar a encontrar música nueva.
- Una experiencia visual e interactiva puede hacer más atractivo ese descubrimiento.

## Descartado
- 16/12/2026 · Iniciar sesión con Spotify: en modo de prueba solo deja entrar a 5 cuentas. En su lugar se puede subir el historial descargado.
- 15/12/2026 · Conectar Apple Music y Amazon Music: no permiten conectar cuentas desde esta web.
- 18/11/2026 · Crear un Spotify Wrapped personal.

## Estado
La web está publicada en GitHub Pages y es la pieza final. La memoria está en Figma.

Queda por probar el tocadiscos con sonido en Safari, iPhone e iPad.

El detalle de cada cambio está en `LOG.md`.
