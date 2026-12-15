// Scroll 02 · Encuesta, preguntas y resultados
const form = document.querySelector('#taste-form');
const steps = [...document.querySelectorAll('.question')];
const nextButton = document.querySelector('#next-button');
const backButton = document.querySelector('#back-button');
const progressFill = document.querySelector('#progress-fill');
const stepLabel = document.querySelector('#step-label');
const percentLabel = document.querySelector('#percent-label');
const dots = [...document.querySelectorAll('.step-dots i')];
const error = document.querySelector('#form-error');
const results = document.querySelector('#results');
let step = 0;
let pageLanguage = 'es';
try { pageLanguage = localStorage.getItem('unloop_language') || 'es'; } catch { /* El idioma también funciona sin almacenamiento local. */ }
const languagePairs = {
  'UNLOOP PRESENTA · TU MAPA MUSICAL':'UNLOOP PRESENTS · YOUR MUSIC MAP',
  'Encuestas':'Surveys','Empezar las encuestas':'Start the surveys','Ir al tocadiscos':'Go to the turntables','Tocadiscos':'Turntables','Explorar':'Explore','Sobre UNLOOP':'About UNLOOP','5 preguntas':'5 questions','6 preguntas':'6 questions','3 preguntas':'3 questions','Encuesta de descubrimiento':'Discovery survey','¿Cuánto repites?':'How much do you repeat?','¿Qué te apetece hoy?':'What are you in the mood for?','Tres maneras de empezar. Ninguna tarda más de un minuto.':'Three ways to start. Each takes a minute or less.','Tus artistas, géneros, energía e idiomas. Te devuelve recomendaciones en tres niveles.':'Your artists, genres, energy and languages. Get recommendations across three levels.','Un test rápido para saber lo cerrado que está tu bucle de escucha.':'A quick test to see how closed your listening loop is.','Dinos el momento y el mood y te hacemos una playlist para el tocadiscos.':'Tell us the moment and mood and we’ll make a turntable playlist.','preguntas en total':'questions in total','cada una, como mucho':'each, at most','niveles de descubrimiento':'discovery levels','Tus resultados':'Your results','Lo último que has hecho en las encuestas. Se actualiza cada vez que repites una.':'Your latest survey results. They update each time you take one.','Todavía no la has hecho.':'You haven’t taken it yet.','Descubre lo cerrado que está tu bucle.':'See how closed your loop is.','Una playlist según tu momento y tu mood.':'A playlist for your moment and mood.','Empezar →':'Start →','← Volver a encuestas':'← Back to surveys','¿Qué géneros escuchas más?':'Which genres do you listen to most?','Elige los que suenen en tu día a día.':'Choose the sounds that are part of your day.','¿Cómo te gusta la música?':'How do you like your music?','Para afinar tus recomendaciones.':'To fine-tune your recommendations.','Tranquila':'Calm','Para concentrarme o relajarme.':'To focus or relax.','Equilibrada':'Balanced','Un poco de todo.':'A bit of everything.','Con energía':'Energetic','Para moverme y bailar.':'To move and dance.','Me da igual':'No preference','Sorpréndeme.':'Surprise me.','¿Cuánto quieres salir de tu bucle?':'How far do you want to get out of your loop?','Mueve el control: más a la derecha, más lejos.':'Move the control: farther right means further out.','Un poco':'A little','Bastante':'Quite a bit','Llévame lejos':'Take me far','Equilibra entre los tres niveles.':'Balance the three levels.','Reggaetón':'Reggaeton','Hip hop':'Hip hop','Pop latino':'Latin pop','Cantautor':'Singer-songwriter','Clásica':'Classical','Bossa nova':'Bossa nova','Folk':'Folk','Salsa':'Salsa','Cumbia':'Cumbia','Chanson':'Chanson','City pop':'City pop',
  'Encuestas':'Surveys','Empezar las encuestas':'Start the surveys','Ir al tocadiscos':'Go to the turntables','Tocadiscos':'Turntables','Explorar':'Explore','Sobre UNLOOP':'About UNLOOP','5 preguntas':'5 questions','6 preguntas':'6 questions','3 preguntas':'3 questions','Encuesta de descubrimiento':'Discovery survey','¿Cuánto repites?':'How much do you repeat?','¿Qué te apetece hoy?':'What are you in the mood for?','Tres maneras de empezar. Ninguna tarda más de un minuto.':'Three ways to start. Each takes a minute or less.','Tus artistas, géneros, energía e idiomas. Te devuelve recomendaciones en tres niveles.':'Your artists, genres, energy and languages. Get recommendations across three levels.','Un test rápido para saber lo cerrado que está tu bucle de escucha.':'A quick test to see how closed your listening loop is.','Elige un sonido, un mood y un idioma. Te prepara una selección para este momento.':'Choose a sound, a mood and a language. Get a selection for this moment.','preguntas en total':'questions in total','cada una, como mucho':'each, at most','niveles de descubrimiento':'discovery levels','Tus resultados':'Your results','Lo último que has hecho en las encuestas. Se actualiza cada vez que repites una.':'Your latest survey results. They update each time you take one.','Todavía no la has hecho.':'You haven’t taken it yet.','Descubre lo cerrado que está tu bucle.':'See how closed your loop is.','Una playlist según tu momento y tu mood.':'A playlist for your moment and your mood.','Empezar →':'Start →','← Volver a encuestas':'← Back to surveys','¿Qué géneros escuchas más?':'Which genres do you listen to most?','Elige los que suenen en tu día a día.':'Choose the sounds that are part of your day.','¿Cómo te gusta la música?':'How do you like your music?','Para afinar tus recomendaciones.':'To fine-tune your recommendations.','Tranquila':'Calm','Para concentrarme o relajarme.':'To focus or relax.','Equilibrada':'Balanced','Un poco de todo.':'A bit of everything.','Con energía':'Energetic','Para moverme y bailar.':'To move and dance.','Me da igual':'No preference','Sorpréndeme.':'Surprise me.','¿Cuánto quieres salir de tu bucle?':'How far do you want to get out of your loop?','Mueve el control: más a la derecha, más lejos.':'Move the control: farther right means further out.','Un poco':'A little','Bastante':'Quite a bit','Llévame lejos':'Take me far','Equilibra entre los tres niveles.':'Balance the three levels.','Reggaetón':'Reggaeton','Hip hop':'Hip hop','Pop latino':'Latin pop','Cantautor':'Singer-songwriter','Clásica':'Classical','Bossa nova':'Bossa nova','Folk':'Folk','Salsa':'Salsa','Cumbia':'Cumbia','Chanson':'Chanson','City pop':'City pop',
  '¿POR QUÉ TENIENDO ACCESO A':'WITH SO MUCH MUSIC AT OUR FINGERTIPS,',
  'TANTA DIVERSIDAD MUSICAL,':'WHY DO WE KEEP',
  'SEGUIMOS ESCUCHANDO LO QUE':'LISTENING TO THE SAME',
  'YA CONOCEMOS?':'THINGS WE ALREADY KNOW?',
  'ENCUENTRA TU PRÓXIMO LOOP':'FIND YOUR NEXT LOOP',
  'Encuentra tu próximo loop ↘':'Find your next loop ↘',
  'Explorar artistas ↗':'Explore artists ↗',
  'ARTISTAS':'ARTISTS',
  'Artistas':'Artists',
  'ESCUCHA · EXPLORA · REPITE DIFERENTE':'LISTEN · EXPLORE · REPEAT DIFFERENTLY',
  'INICIA SESIÓN':'SIGN IN','MI CUENTA':'MY ACCOUNT','Abrir menú':'Open menu','Cerrar menú':'Close menu',
  'Inicio':'Home','Encuesta':'Survey','Descubre a tu manera':'Discover your way','Nosotros':'About us',
  'EMPIEZA POR TU OÍDO.':'START WITH YOUR EARS.','Tu próximo descubrimiento empieza aquí.':'Your next discovery starts here.',
  'Cuéntanos qué escuchas y qué te apetece probar. Te proponemos un loop a tu medida.':'Tell us what you listen to and what you feel like trying. We’ll find a loop for you.',
  'Tú eliges el punto de partida.':'You choose where to start.','Conecta Spotify solo si quieres guardar tus loops en playlists privadas.':'Connect Spotify only if you want to save your loops to private playlists.',
  '5 PREGUNTAS · 2 MINUTOS':'5 QUESTIONS · 2 MINUTES','¿Qué artistas tienes':'Which artists are on your','Escribe hasta tres de tus favoritos.':'Add up to three favorites.',
  'ARTISTAS':'ARTISTS','Sepáralos con comas.':'Separate them with commas.','¿Qué sonidos':'What sounds','te':'are calling to you','Elige todos los que te apetezcan.':'Choose all that appeal to you.',
  '¿En qué idioma':'Which language','te apetece':'would you like to','explorar?':'explore?','Marca todos los que te gustaría escuchar.':'Choose all the languages you’d like to hear.',
  'Español':'Spanish','Inglés':'English','Otros idiomas':'Other languages','Me da igual ✳':'Any language ✳',
  '¿Qué buscas':'What are you looking for','cuando':'when you','escuchas?':'listen?','Puedes elegir más de uno.':'Choose more than one.',
  'Desconectar':'Unwind','Subidón':'Energy','Acompañamiento':'Company','Inspiración':'Inspiration','Moverme':'Movement','Un poco de todo':'A bit of everything',
  '¿Hasta dónde':'How far','quieres':'do you want to','llegar?':'go?','Marca la distancia que te apetece hoy.':'Choose how far you feel like exploring today.',
  'Algo familiar':'Something familiar','Quiero sentirme en casa.':'Keep me in my comfort zone.','Un paso al lado':'One step aside','Sorpréndeme un poco.':'Surprise me a little.','Sin mapa':'No map','Hoy me atrevo con todo.':'I’m up for anything today.',
  '← ATRÁS':'← BACK','SIGUIENTE':'NEXT','VER DESCUBRIMIENTOS':'SHOW MY DISCOVERIES','BUSCANDO TU PRÓXIMO LOOP…':'FINDING YOUR NEXT LOOP…',
  'Sal de repeat.':'Break the loop.','Entra en play.':'Hit play.','TU PRÓXIMO LOOP':'YOUR NEXT LOOP','SELECCIÓN PERSONALIZADA':'MADE FOR YOU','SEGÚN TUS RESPUESTAS':'BASED ON YOUR ANSWERS',
  'Empieza por aquí':'Start here','CANCIONES PARA TI':'SONGS FOR YOU','Escucha un álbum':'Explore an album','ÁLBUMES':'ALBUMS','Conoce otra voz':'Meet a new voice','ARTISTAS':'ARTISTS',
  'Las recomendaciones se buscan directamente en Spotify según tus artistas, estilos, idioma, energía y distancia. Pulsa una portada para cargar su reproductor; el audio y las condiciones de escucha dependen de Spotify y de tu cuenta.':'Recommendations are searched directly in Spotify based on your artists, genres, language, mood and distance. Select a cover to load its player; audio availability depends on Spotify and your account.',
  'DESTINO EN SPOTIFY':'SPOTIFY PLAYLIST','Crear una playlist privada nueva':'Create a new private playlist','AÑADIR A MI PLAYLIST DE SPOTIFY':'ADD TO MY SPOTIFY PLAYLIST','EMPEZAR DE NUEVO ↺':'START OVER ↺',
  'Tres niveles, tres mini encuestas y nuevos resultados para explorar a tu ritmo.':'Three paths, three quick surveys and fresh music to explore at your pace.',
  '¿QUIERES IR MÁS LEJOS?':'WANT TO GO FURTHER?','Tres distancias para encontrar el siguiente hilo musical. Entra en Descubre para conocer cada ruta y hacer sus encuestas.':'Three distances to find your next musical connection. Visit Discover to explore each path and take its survey.','UN ECO FAMILIAR':'A FAMILIAR ECHO','Empieza cerca ↗':'START CLOSE ↗','OTRA ÓRBITA':'A NEW ORBIT','Conecta dos mundos ↗':'CONNECT TWO WORLDS ↗','SIN MAPA':'OFF THE MAP','Sal de tu zona ↗':'LEAVE YOUR COMFORT ZONE ↗','EXPLORAR LAS RUTAS MUSICALES ↗':'EXPLORE THE MUSIC PATHS ↗','MEZCLA UN LOOP':'MIX A LOOP','UN ESPACIO PARA JUGAR':'A SPACE TO PLAY','Ordena tus canciones y crea una playlist con tu propio ritmo.':'Arrange your songs and make a playlist with your own rhythm.','Prueba una mezcla visual y guárdala en Spotify para aplicar allí sus transiciones.':'Try a visual mix and save it to Spotify to add transitions there.','ABRIR EL ESTUDIO':'OPEN THE STUDIO','CONOCE EL RECORRIDO COMPLETO ↗':'SEE THE FULL JOURNEY ↗','Una pregunta, un historial de escucha y una invitación a descubrir sin juzgar tus gustos.':'One question, a listening history and an invitation to discover without judging your taste.','CONOCE EL PROYECTO ↗':'MEET THE PROJECT ↗','LO QUE TE MUEVE':'WHAT MOVES YOU','EL SONIDO EN COMÚN':'SOUND WE SHARE','EL SIGUIENTE LOOP':'THE NEXT LOOP','Spotify no ha devuelto canciones nuevas para este loop. Cambia de artista o inténtalo de nuevo.':'Spotify did not return new songs for this loop. Try another artist or search again.',
  'DESCUBRE A TU MANERA':'DISCOVER YOUR WAY','FAMILIAR':'FAMILIAR','TERRITORY':'TERRITORY','CROSS':'CROSS','OVER':'OVER','OUT OF':'OUT OF','COMFORT':'COMFORT',
  'Artistas nuevos con algo de ese sonido que ya te encanta.':'New artists with something of the sound you already love.',
  'Conexiones inesperadas entre tus gustos y otros mundos.':'Unexpected connections between your tastes and new worlds.',
  'Una invitación a escuchar más allá de lo de siempre.':'An invitation to listen beyond the familiar.',
  'ABRIR ESTE CAMINO':'OPEN THIS PATH','Partimos de artistas y canciones que ya están en tu zona conocida. Buscamos propuestas nuevas que compartan algún rasgo contigo: el género, la energía, la voz o el ambiente.':'We start with artists and songs in your comfort zone, then find new sounds that share a genre, energy, voice or atmosphere.',
  'Conectamos tus gustos con otro estilo, escena o forma de producir. La idea es encontrar el puente entre dos mundos, no saltar a ciegas.':'We connect your tastes to another style, scene or production approach, finding a bridge between two worlds.',
  'Dejamos que tus gustos sean el punto de partida, pero nos permitimos llegar más lejos: sonidos, escenas y artistas que quizá aún no forman parte de tu rutina.':'Your tastes are the starting point, then we venture toward sounds, scenes and artists outside your routine.',
  'HACER ENCUESTA EXPRESS':'TAKE THE QUICK SURVEY','NOSOTROS':'ABOUT US','UNLOOP nace de una pregunta: ¿por qué, teniendo acceso a tanta diversidad musical, seguimos escuchando lo que ya conocemos? Para explorarla, analicé mi propio historial de Spotify entre 2018 y 2026: 1.873 horas de escucha, 53.385 reproducciones, 7.466 canciones y 2.249 artistas.':'UNLOOP began with a question: with so much music available, why do we keep listening to what we already know? To explore it, I analysed my Spotify history from 2018 to 2026: 1,873 listening hours, 53,385 plays, 7,466 songs and 2,249 artists.',
  'Al mirar esos datos descubrí que, aunque había escuchado a miles de artistas, gran parte de mi tiempo se concentraba en un grupo mucho más pequeño. De ahí sale UNLOOP: una invitación a usar lo que ya nos gusta como punto de partida para descubrir artistas y canciones nuevas, sin juzgar nuestros gustos.':'The data showed me that even after listening to thousands of artists, much of my time went to a much smaller group. UNLOOP turns what we love into a starting point for finding new artists and songs, without judging our taste.',
  'MI ESPACIO':'MY SPACE','TU MÚSICA, A TU MANERA':'YOUR MUSIC, YOUR WAY','CERRAR SESIÓN':'SIGN OUT','CONECTAR SPOTIFY':'CONNECT SPOTIFY','CREAR Y GUARDAR UN NUEVO LOOP':'CREATE AND SAVE A NEW LOOP',
  'LOOPS GUARDADOS':'SAVED LOOPS','NOVEDADES DE TUS ARTISTAS':'ARTIST UPDATES','PRÓXIMOS CONCIERTOS':'UPCOMING CONCERTS','BUSCAR':'SEARCH','VOLVER ARRIBA ↑':'BACK TO TOP ↑',
  '¡HOLA DE NUEVO!':'WELCOME BACK!','CORREO ELECTRÓNICO':'EMAIL ADDRESS','CONTINUAR':'CONTINUE','CONTINUAR CON GOOGLE':'CONTINUE WITH GOOGLE','CONTINUAR CON APPLE':'CONTINUE WITH APPLE','CONTINUAR CON INSTAGRAM':'CONTINUE WITH INSTAGRAM','¿NO TIENES CUENTA?':'NEW TO UNLOOP?'
  ,'UNIVERSOS MUSICALES':'MUSIC WORLDS','ALT-R&B':'ALT-R&B','ELECTRÓNICA':'ELECTRONIC','¡Sorpréndeme!':'Surprise me!','¿Qué sonido te apetece explorar?':'What sound would you like to explore?','¿Qué quieres sentir al escuchar?':'What do you want to feel while listening?','Calma':'Calm','Energía':'Energy','IDIOMA':'LANGUAGE','Me da igual':'Any language','Otros idiomas':'Other languages','ENCUESTA EXPRESS · 2 PREGUNTAS':'QUICK SURVEY · 2 QUESTIONS','Encuentra otro ángulo.':'Find another angle.','Dos decisiones rápidas y una selección musical nueva.':'Two quick choices and a fresh music selection.','ENCUENTRA MI SIGUIENTE LOOP':'FIND MY NEXT LOOP','BUSCANDO TU LOOP…':'FINDING YOUR LOOP…','Tus descubrimientos':'Your discoveries','ÁLBUMES':'ALBUMS','ARTISTAS':'ARTISTS','VISTA PREVIA · 30 S':'30-SECOND PREVIEW','PROBAR OTRA VEZ ↺':'TRY AGAIN ↺','Nuevos sonidos familiares':'New familiar sounds','Un puente hacia otro sonido':'A bridge to a new sound','Fuera de tu loop habitual':'Outside your usual loop','AÑADIR A MI PLAYLIST DE SPOTIFY':'ADD TO MY SPOTIFY PLAYLIST','Inicio':'Home','Nosotros':'About us','DESCUBRE A TU MANERA':'DISCOVER YOUR WAY','POP':'POP','INDIE':'INDIE','HIP-HOP':'HIP-HOP','JAZZ':'JAZZ','ROCK':'ROCK','Lo que ya conoces':'What you already know','Lo que te mueve':'What moves you','Lo que aún no conoces':'What you don’t know yet','UNIVERSOS MUSICALES':'MUSIC WORLDS','ABRIR ESTE CAMINO':'OPEN THIS PATH','Ideal si:':'Best for:','quieres descubrir sin alejarte demasiado de lo que ya disfrutas.':'you want discovery that stays close to what you enjoy.','te apetece una sorpresa que todavía se sienta cercana.':'you want a surprise that still feels familiar.','hoy te apetece explorar sin saber exactamente qué vas a encontrar.':'you want to explore without knowing exactly what you’ll find.','Busca fechas en una ciudad para los artistas que ya loopeaste.':'Find dates in a city for artists in your loops.','Añade tu clave de Ticketmaster a config.js para activar la búsqueda de conciertos.':'Add your Ticketmaster key to config.js to enable concert search.','Conecta Spotify para guardar y ver tus loops personales.':'Connect Spotify to save and see your personal loops.','Conecta Spotify para ver tus loops guardados.':'Connect Spotify to see your saved loops.','Ciudad · ej. Barcelona':'City · e.g. Barcelona','Ej. Rosalía, Frank Ocean…':'E.g. Rosalía, Frank Ocean…','Tu próxima canción':'Your next song','Prueba otro sonido para encontrar álbumes.':'Try another sound to find albums.','Prueba otro sonido para encontrar artistas.':'Try another sound to find artists.'
  ,'UNIVERSOS MUSICALES':'MUSIC WORLDS','ALT-R&B':'ALT-R&B','ELECTRÓNICA':'ELECTRONIC','¡Sorpréndeme!':'Surprise me!','¿Qué sonido te apetece explorar?':'What sound would you like to explore?','¿Qué quieres sentir al escuchar?':'What do you want to feel while listening?','Calma':'Calm','Energía':'Energy','IDIOMA':'LANGUAGE','Me da igual':'Any language','Otros idiomas':'Other languages','ENCUESTA EXPRESS · 2 PREGUNTAS':'QUICK SURVEY · 2 QUESTIONS','Encuentra otro ángulo.':'Find another angle.','Dos decisiones rápidas y una selección musical nueva.':'Two quick choices and a fresh music selection.','ENCUENTRA MI SIGUIENTE LOOP':'FIND MY NEXT LOOP','BUSCANDO TU LOOP…':'FINDING YOUR LOOP…','Tus descubrimientos':'Your discoveries','ÁLBUMES':'ALBUMS','ARTISTAS':'ARTISTS','VISTA PREVIA · 30 S':'30-SECOND PREVIEW','PROBAR OTRA VEZ ↺':'TRY AGAIN ↺','Nuevos sonidos familiares':'New familiar sounds','Un puente hacia otro sonido':'A bridge to a new sound','Fuera de tu loop habitual':'Outside your usual loop','AÑADIR A MI PLAYLIST DE SPOTIFY':'ADD TO MY SPOTIFY PLAYLIST','Inicio':'Home','Nosotros':'About us','DESCUBRE A TU MANERA':'DISCOVER YOUR WAY','POP':'POP','INDIE':'INDIE','HIP-HOP':'HIP-HOP','JAZZ':'JAZZ','ROCK':'ROCK','Lo que ya conoces':'What you already know','Lo que te mueve':'What moves you','Lo que aún no conoces':'What you don’t know yet','UNIVERSOS MUSICALES':'MUSIC WORLDS','ABRIR ESTE CAMINO':'OPEN THIS PATH','Ideal si:':'Best for:','quieres descubrir sin alejarte demasiado de lo que ya disfrutas.':'you want discovery that stays close to what you enjoy.','te apetece una sorpresa que todavía se sienta cercana.':'you want a surprise that still feels familiar.','hoy te apetece explorar sin saber exactamente qué vas a encontrar.':'you want to explore without knowing exactly what you’ll find.','Busca fechas en una ciudad para los artistas que ya loopeaste.':'Find dates in a city for artists in your loops.','Añade tu clave de Ticketmaster a config.js para activar la búsqueda de conciertos.':'Add your Ticketmaster key to config.js to enable concert search.','Conecta Spotify para guardar y ver tus loops personales.':'Connect Spotify to save and see your personal loops.','Conecta Spotify para ver tus loops guardados.':'Connect Spotify to see your saved loops.','Ciudad · ej. Barcelona':'City · e.g. Barcelona','Ej. Rosalía, Frank Ocean…':'E.g. Rosalía, Frank Ocean…','Tu próxima canción':'Your next song','Prueba otro sonido para encontrar álbumes.':'Try another sound to find albums.','Prueba otro sonido para encontrar artistas.':'Try another sound to find artists.','Estudio UNLOOP':'UNLOOP STUDIO','ESTUDIO UNLOOP':'UNLOOP STUDIO','Cómo funciona':'How it works','CÓMO FUNCIONA':'HOW IT WORKS','ELIGE UNA DIRECCIÓN':'CHOOSE A DIRECTION','Un sonido nuevo puede empezar con una imagen.':'A new sound can start with an image.','Acerca una carta al centro para elegir cómo quieres descubrir hoy.':'Bring a card to the center to choose how you want to discover today.','ABRIR MI ENCUESTA':'OPEN MY SURVEY','SIN MAPA':'OFF THE MAP','OTRA ÓRBITA':'A NEW ORBIT','UN ECO FAMILIAR':'A FAMILIAR ECHO','Una curiosidad basta para poner el descubrimiento en marcha.':'A little curiosity is all it takes to start discovering.','CUENTA LO QUE TE MUEVE':'TELL US WHAT MOVES YOU','ENCUENTRA EL HILO':'FIND THE CONNECTION','DALE AL PLAY':'PRESS PLAY','Elige artistas, estilos, idiomas y energía. La encuesta te toma un par de minutos.':'Choose artists, genres, languages and moods. The survey takes a couple of minutes.','UNLOOP usa tus respuestas para acercarte a canciones, álbumes y artistas del catálogo.':'UNLOOP uses your answers to find songs, albums and artists in the catalog.','Prueba fragmentos, guarda un loop en Spotify y vuelve a explorar desde otro ángulo.':'Preview tracks, save a loop to Spotify and explore from a new angle.','Una ruta cercana: estilos, energía o voces que recuerdan a tus favoritos, con artistas nuevos por descubrir.':'A nearby route: genres, moods or voices that echo your favorites, with new artists to discover.','Una mezcla con un pie en lo conocido y otro en un género vecino. Encuentra el hilo entre dos mundos.':'A mix with one foot in the familiar and one in a neighboring genre. Find the thread between two worlds.','Una salida más atrevida hacia escenas y sonidos que quizá aún no formen parte de tu día a día.':'A bolder journey into scenes and sounds outside your everyday listening.'
};
Object.assign(languagePairs, {
  '¿Qué sonido te apetece hoy?':'What sound are you in the mood for today?',
  '¿Con qué energía quieres acompañar el día?':'What energy do you want to bring to your day?',
  'Tres decisiones rápidas y una playlist para el momento que tienes ahora.':'Three quick choices and a playlist for the moment you are in.',
  '3 PREGUNTAS · 1 MINUTO':'3 QUESTIONS · 1 MINUTE',
  '6 PREGUNTAS · 1 MINUTO':'6 QUESTIONS · 1 MINUTE',
  'Elige un sonido y un estado de ánimo. La onda seguirá tu selección.':'Choose a sound and a mood. The wave will follow your choices.',
  'Elige primero el mood que te apetece hoy.':'Choose the mood you feel like today first.'
});
const englishToSpanish = Object.fromEntries(Object.entries(languagePairs).map(([es,en])=>[en,es]));
function t(es, en) { return pageLanguage === 'en' ? (en || languagePairs[es] || es) : es; }
function applyLanguage() {
  const translations = pageLanguage === 'en' ? languagePairs : englishToSpanish;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, trimmed = node.nodeValue.trim();
    let replacement = translations[trimmed];
    if (!replacement && pageLanguage === 'en' && /^CANCIÓN ·/.test(trimmed)) replacement = trimmed.replace('CANCIÓN ·','TRACK ·');
    if (!replacement && pageLanguage === 'en' && /^ÁLBUM ·/.test(trimmed)) replacement = trimmed.replace('ÁLBUM ·','ALBUM ·');
    if (!replacement && pageLanguage === 'en' && /^ARTISTA ·/.test(trimmed)) replacement = trimmed.replace('ARTISTA ·','ARTIST ·');
    if (replacement) node.nodeValue = node.nodeValue.replace(trimmed, replacement);
  }
  const attributes = {'Abrir menú':'Open menu','Cerrar menú':'Close menu','Cerrar':'Close','Canción anterior':'Previous song','Siguiente canción':'Next song','Reproducir vista previa':'Play preview','Abrir en Spotify':'Open in Spotify','Ej. Rosalía, Frank Ocean…':'E.g. Rosalía, Frank Ocean…','tu@email.com':'you@email.com','Ciudad · ej. Barcelona':'City · e.g. Barcelona','Explorar sonidos sin mapa':'Explore sounds off the map','Explorar una mezcla inesperada':'Explore an unexpected mix','Explorar sonidos familiares':'Explore familiar sounds','Elige una forma de descubrir música':'Choose a way to discover music'};
  document.querySelectorAll('[aria-label], [placeholder]').forEach(el => ['aria-label','placeholder'].forEach(attr => {
    const value = el.getAttribute(attr); if (!value) return;
    const translated = pageLanguage === 'en' ? attributes[value] : Object.fromEntries(Object.entries(attributes).map(([es,en])=>[en,es]))[value];
    if (translated) el.setAttribute(attr, translated);
  }));
  document.documentElement.lang = pageLanguage;
  document.querySelectorAll('#language-select, #language-select-menu').forEach(selector => { if (selector.value !== pageLanguage) selector.value = pageLanguage; });
  document.title = pageLanguage === 'en' ? 'UNLOOP — Break the listening loop' : 'UNLOOP — Break the listening loop';
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function updateSurveyResultCard(kind, count, summary) {
  const index = kind === 'repeat' ? 1 : kind === 'mood' ? 2 : 0;
  const card = document.querySelectorAll('.preview-result-card')[index];
  if (!card) return;
  card.querySelector('strong').textContent = String(count);
  card.querySelector('p').textContent = summary;
  try {
    const saved = JSON.parse(localStorage.getItem('unloop_survey_results') || '{}');
    saved[kind] = { count, summary };
    localStorage.setItem('unloop_survey_results', JSON.stringify(saved));
  } catch { /* El resultado visible no depende del almacenamiento. */ }
}
try {
  const savedResults = JSON.parse(localStorage.getItem('unloop_survey_results') || '{}');
  Object.entries(savedResults).forEach(([kind, result]) => updateSurveyResultCard(kind, result.count, result.summary));
} catch { /* La página se inicia con los estados vacíos de Figma. */ }

function setStep(index) {
  step = index;
  steps.forEach((item, i) => { item.hidden = i !== step; });
  const percent = Math.round(((step + 1) / steps.length) * 100);
  progressFill.style.width = `${percent}%`;
  stepLabel.textContent = `PASO 0${step + 1} / 0${steps.length}`;
  percentLabel.textContent = `${percent}%`;
  dots.forEach((dot, i) => dot.classList.toggle('on', i === step));
  backButton.hidden = step === 0;
  nextButton.innerHTML = step === steps.length - 1 ? 'VER DESCUBRIMIENTOS <span>↗</span>' : 'SIGUIENTE <span>→</span>';
  error.textContent = '';
  applyLanguage();
}

setStep(0);

async function getCatalogRecommendations(loop) {
  if (!window.UnloopSpotify?.isConnected()) {
    throw new Error("Conecta tu Spotify desde «Inicia sesión» para consultar recomendaciones en su catálogo.");
  }
  return window.UnloopSpotify.getSurveyRecommendations(loop);
}

function renderSongCards(picks) {
  const loop = window.unloopPending || {};
  const taste = (loop.genres || []).filter(value => value !== 'Sorpresa').slice(0, 2).join(' · ') || 'tus artistas favoritos';
  return picks.map((pick, index) => {
    const query = encodeURIComponent(`${pick.artist} ${pick.song}`);
    const spotifyUrl = pick.catalogUrl || `https://open.spotify.com/search/${query}`;
    return `<article class="cover-card${index === 2 ? ' cover-card-featured' : ''}" data-pick-index="${index}">
      <button type="button" class="cover-art-button" data-preview-index="${index}" aria-label="Escuchar ${escapeHtml(pick.song)} de ${escapeHtml(pick.artist)}">
        <span class="cover-art">${pick.artwork ? `<img src="${escapeHtml(pick.artwork)}" alt="Portada de ${escapeHtml(pick.song)}" loading="lazy">` : '<i aria-hidden="true"></i>'}<b>▶</b></span>
      </button>
      <div class="cover-copy"><strong>${escapeHtml(pick.artist)}</strong><small>Escucha: “${escapeHtml(pick.song)}”</small></div>
      <p class="cover-why">Porque te gusta ${escapeHtml(taste)}, esta canción abre una puerta cercana a otro sonido.</p>
      <nav class="cover-services" aria-label="Dónde escuchar ${escapeHtml(pick.song)}"><a href="${escapeHtml(spotifyUrl)}" target="_blank" rel="noopener noreferrer">Spotify</a><a href="https://music.apple.com/search?term=${query}" target="_blank" rel="noopener noreferrer">Apple Music</a><a href="https://music.amazon.com/search/${query}" target="_blank" rel="noopener noreferrer">Amazon</a><a href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">YouTube</a></nav>
      <div class="cover-actions"><button type="button" data-save-pick="${index}" aria-label="Guardar ${escapeHtml(pick.song)}">♡ Guardar</button><button type="button" data-known-pick="${index}">Ya la conozco</button></div>
    </article>`;
  }).join('');
}

function renderMiniCards(items, kind) {
  return items.map((item, index) => `<a class="mini-music-card" href="${escapeHtml(item.catalogUrl)}" target="_blank" rel="noopener noreferrer">
    <span class="mini-art">${item.artwork ? `<img src="${escapeHtml(item.artwork)}" alt="" loading="lazy">` : '<i>UN<br>LOOP</i>'}</span>
    <span class="mini-copy"><small>${kind} · 0${index + 1}</small><strong>${escapeHtml(item.title || item.artist)}</strong><span>${escapeHtml(item.title ? item.artist : item.detail)}</span></span><b>↗</b>
  </a>`).join('');
}

const previewAudio = document.querySelector('#preview-audio');
let activePreviewPicks = [];
let activePreviewIndex = 0;
function selectPreview(index, autoplay = true) {
  if (!activePreviewPicks.length) return;
  activePreviewIndex = (index + activePreviewPicks.length) % activePreviewPicks.length;
  const pick = activePreviewPicks[activePreviewIndex];
  document.querySelectorAll('#track-recommendations .cover-card').forEach((card, cardIndex) => {
    card.classList.toggle('cover-card-active', cardIndex === activePreviewIndex);
    if (cardIndex === activePreviewIndex && autoplay) card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
  document.querySelector('#player-art').src = pick.artwork || '';
  document.querySelector('#player-art').hidden = !pick.artwork;
  document.querySelector('#player-title').textContent = pick.song;
  document.querySelector('#player-artist').textContent = pick.artist;
  document.querySelector('#player-link').href = pick.catalogUrl;
  const playButton = document.querySelector('#player-toggle');
  previewAudio.pause(); previewAudio.removeAttribute('src');
  playButton.disabled = false; playButton.textContent = '↗';
  document.querySelector('#player-status').textContent = 'SPOTIFY · PULSA PLAY EN EL REPRODUCTOR';
  const embed = document.querySelector('#spotify-embed');
  if (embed && pick.id) embed.src = `https://open.spotify.com/embed/track/${encodeURIComponent(pick.id)}?utm_source=generator&theme=0`;
}

document.querySelector('#player-toggle').addEventListener('click', async () => {
  const pick = activePreviewPicks[activePreviewIndex];
  if (pick?.catalogUrl) window.open(pick.catalogUrl, '_blank', 'noopener,noreferrer');
});
document.querySelector('#player-prev').addEventListener('click', () => selectPreview(activePreviewIndex - 1));
document.querySelector('#player-next').addEventListener('click', () => selectPreview(activePreviewIndex + 1));
document.querySelector('#track-recommendations').addEventListener('click', event => {
  const button = event.target.closest('[data-preview-index]');
  if (button && !button.disabled) selectPreview(Number(button.dataset.previewIndex));
});
previewAudio.addEventListener('ended', () => selectPreview(activePreviewIndex + 1));
previewAudio.addEventListener('timeupdate', () => {
  const progress = previewAudio.duration ? previewAudio.currentTime / previewAudio.duration * 100 : 0;
  document.querySelector('#player-progress').style.width = `${progress}%`;
});

async function showRecommendations() {
  const artists = window.UnloopArtists.readNames(document.querySelector('#artists').value).slice(0, 3);
  const genres = [...document.querySelectorAll('input[name="genre"]:checked')].map(input => input.value);
  const languages = [...document.querySelectorAll('input[name="language"]:checked')].map(input => input.value);
  const moods = [...document.querySelectorAll('input[name="mood"]:checked')].map(input => input.value);
  const distance = document.querySelector('input[name="distance"]:checked')?.value || 'Familiar Territory';
  const selectedGenres = genres.length ? genres : ['Sorpresa'];
  const loop = { artists, genres: selectedGenres, languages, moods, distance, picks: [] };
  if (!window.UnloopSpotify?.isConnected()) {
    error.textContent = 'Para recomendarte música del catálogo de Spotify, conecta tu cuenta antes de terminar.';
    document.querySelector('#sign-in-link').click();
    return;
  }
  const originalLabel = nextButton.innerHTML;
  nextButton.disabled = true;
  nextButton.textContent = 'BUSCANDO TU PRÓXIMO LOOP…';
  document.querySelector('#loop-thinking').hidden = false;
  error.textContent = '';
  try {
    const catalog = await getCatalogRecommendations(loop);
    loop.picks = catalog.picks;
    loop.albums = catalog.albums;
    loop.recommendedArtists = catalog.artists;
    loop.artistSeeds = (catalog.artistSeeds || []).map(item => item.artistName);
  } catch (cause) {
    error.textContent = cause.message || 'No hemos podido encontrar canciones ahora. Inténtalo otra vez.';
    return;
  } finally {
    nextButton.disabled = false;
    nextButton.innerHTML = originalLabel;
    document.querySelector('#loop-thinking').hidden = true;
  }
  window.unloopPending = loop;
  try { localStorage.setItem('unloop_latest_recommendations', JSON.stringify(loop.picks)); } catch { /* La encuesta sigue disponible aunque no haya almacenamiento. */ }
  const artistsText = artists.length ? escapeHtml(artists.join(', ')) : 'tus respuestas';
  const moodText = moods.length ? moods.join(' · ') : 'Curiosidad';
  const languageText = languages.length ? languages.join(' · ') : 'Cualquier idioma';
  document.querySelector('#result-details').innerHTML = `<p class="result-summary">Tu punto de partida: <strong>${artistsText}</strong> · <strong>${escapeHtml(selectedGenres.join(', '))}</strong> · <strong>${escapeHtml(moodText)}</strong> · <strong>${escapeHtml(languageText)}</strong> · <strong>${escapeHtml(distance)}</strong>.</p>`;
  document.querySelector('#track-recommendations').innerHTML = renderSongCards(loop.picks);
  document.querySelectorAll('[data-result-distance]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.resultDistance === distance)));
  const seedNames = [...new Set([...(artists || []), ...(loop.artistSeeds || [])])].slice(0, 6);
  document.querySelector('#map-seed-chips').innerHTML = seedNames.map(name => `<span>${escapeHtml(name)}</span>`).join('');
  document.querySelector('#map-core-label').textContent = (selectedGenres.slice(0, 2).join(' · ') || 'TUS ARTISTAS').toLocaleUpperCase();
  document.querySelector('#map-description').textContent = `Tu zona de confort parte de ${artists.length ? artists.join(', ') : 'tus respuestas'}. Hemos trazado tres distancias para que elijas cuánto quieres explorar.`;
  const mapArtists = [...new Set([...(loop.recommendedArtists || []).map(item => item.artist || item.title), ...(loop.artistSeeds || [])])].filter(Boolean).slice(0, 9);
  document.querySelector('#map-artist-dots').innerHTML = mapArtists.map((name, index) => `<span class="map-artist-dot dot-pos-${index + 1}" title="${escapeHtml(name)}">${escapeHtml(name)}</span>`).join('');
  document.querySelector('#album-recommendations').innerHTML = loop.albums.length ? renderMiniCards(loop.albums, 'ÁLBUM') : '<p class="catalog-empty">Prueba con otro estilo para encontrar más álbumes.</p>';
  document.querySelector('#artist-recommendations').innerHTML = loop.recommendedArtists.length ? renderMiniCards(loop.recommendedArtists, 'ARTISTA') : '<p class="catalog-empty">Prueba con otro estilo para encontrar más artistas.</p>';
  activePreviewPicks = loop.picks; selectPreview(Math.min(2, loop.picks.length - 1), false);
  document.querySelector('#player-progress').style.width = '0%';
  form.hidden = true;
  results.hidden = false;
  updateSurveyResultCard('discovery', loop.picks.length, `Selección lista · ${loop.distance}`);
  progressFill.style.width = '100%';
  stepLabel.textContent = 'MAPA COMPLETADO';
  percentLabel.textContent = '100%';
  applyLanguage();
  document.querySelector('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('[data-result-distance]').forEach(button => button.addEventListener('click', async () => {
  const base = window.unloopPending;
  if (!base || button.getAttribute('aria-pressed') === 'true') return;
  const distance = button.dataset.resultDistance;
  const shelf = document.querySelector('#track-recommendations');
  document.querySelectorAll('[data-result-distance]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  shelf.innerHTML = '<p class="catalog-empty">Buscando esta distancia de escucha…</p>';
  try {
    const routed = { ...base, distance };
    const catalog = await getCatalogRecommendations(routed);
    routed.picks = catalog.picks; routed.albums = catalog.albums; routed.recommendedArtists = catalog.artists;
    routed.artistSeeds = (catalog.artistSeeds || []).map(item => item.artistName);
    window.unloopPending = routed;
    try { localStorage.setItem('unloop_latest_recommendations', JSON.stringify(routed.picks)); } catch { /* Conserva los últimos resultados mientras esta pestaña siga abierta. */ }
    shelf.innerHTML = renderSongCards(routed.picks);
    document.querySelector('#album-recommendations').innerHTML = routed.albums.length ? renderMiniCards(routed.albums, 'ÁLBUM') : '<p class="catalog-empty">Prueba con otro estilo para encontrar más álbumes.</p>';
    document.querySelector('#artist-recommendations').innerHTML = routed.recommendedArtists.length ? renderMiniCards(routed.recommendedArtists, 'ARTISTA') : '<p class="catalog-empty">Prueba con otro estilo para encontrar artistas.</p>';
    activePreviewPicks = routed.picks; selectPreview(Math.min(2, routed.picks.length - 1), false);
    document.querySelector('#result-details').innerHTML = `<p class="result-summary">Distancia elegida: <strong>${escapeHtml(distance)}</strong> · estilos: <strong>${escapeHtml(routed.genres.join(' · '))}</strong>.</p>`;
  } catch (cause) {
    shelf.innerHTML = `<p class="catalog-empty">${escapeHtml(cause.message || 'No se pudo cargar esta distancia. Inténtalo otra vez.')}</p>`;
  }
}));

nextButton.addEventListener('click', () => {
  if (step === 0 && !window.UnloopArtists.readNames(document.querySelector('#artists').value).length) {
    error.textContent = 'Escribe al menos un artista para empezar.';
    document.querySelector('#artist-query').focus();
    return;
  }
  if (step === 2 && !document.querySelector('input[name="mood"]:checked')) {
    error.textContent = 'Elige una energía para orientar tu loop.';
    return;
  }
  if (step === 3 && !document.querySelector('input[name="language"]:checked')) {
    error.textContent = 'Elige al menos una opción de idioma para orientar tu loop.';
    return;
  }
  if (step < steps.length - 1) setStep(step + 1);
  else showRecommendations();
});
backButton.addEventListener('click', () => setStep(Math.max(0, step - 1)));
document.querySelector('#restart-button').addEventListener('click', () => {
  form.reset(); form.hidden = false; results.hidden = true; setStep(0);
  document.querySelector('#artist-query').focus({ preventScroll: true });
});
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== 'Enter' || event.isComposing || event.target.matches('textarea, button')) return;
  event.preventDefault();
  if (!nextButton.disabled) nextButton.click();
});

// Selector de idioma y encuestas express de Descubre.
document.querySelectorAll('#language-select, #language-select-menu').forEach(selector => selector.addEventListener('change', event => {
  pageLanguage = event.target.value === 'en' ? 'en' : 'es';
  try { localStorage.setItem('unloop_language', pageLanguage); } catch { /* El idioma sigue activo durante esta visita. */ }
  applyLanguage();
}));
applyLanguage();

const pathDialog = document.querySelector('#path-quiz-dialog');
const pathForm = document.querySelector('#path-quiz-form');
const pathError = document.querySelector('#path-quiz-error');
const pathAudio = document.querySelector('#path-preview-audio');
let pathMode = 'Familiar Territory';
let pathPicks = [];
let pathPickIndex = 0;
function playPathPick(index, autoplay = true) {
  if (!pathPicks.length) return;
  pathPickIndex = (index + pathPicks.length) % pathPicks.length;
  const pick = pathPicks[pathPickIndex];
  document.querySelectorAll('#path-track-recommendations .cover-card').forEach((card, cardIndex) => {
    card.classList.toggle('cover-card-active', cardIndex === pathPickIndex);
    if (cardIndex === pathPickIndex && autoplay) card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
  document.querySelector('#path-player-title').textContent = pick.song;
  document.querySelector('#path-player-artist').textContent = pick.artist;
  document.querySelector('#path-player-link').href = pick.catalogUrl;
  document.querySelector('#path-player-progress').style.width = '0%';
  const button = document.querySelector('#path-player-toggle');
  const embed = document.querySelector('#path-spotify-embed');
  if (embed && pick.id) embed.src = `https://open.spotify.com/embed/track/${encodeURIComponent(pick.id)}?utm_source=generator&theme=0`;
  pathAudio.pause(); pathAudio.removeAttribute('src'); button.disabled = false; button.textContent = '↗';
  document.querySelector('#path-player-status').textContent = 'SPOTIFY · PULSA PLAY EN EL REPRODUCTOR';
  if (!pick.preview) return;
  pathAudio.src = pick.preview; pathAudio.currentTime = 0;
  if (autoplay) pathAudio.play().then(() => { button.textContent = 'Ⅱ'; }).catch(() => {});
}
function openPathQuiz(mode, quickSurvey = 'path') {
  pathMode = mode;
  window.unloopQuickSurvey = quickSurvey;
  pathDialog.dataset.survey = quickSurvey;
  document.querySelector('.mood-interaction').setAttribute('aria-hidden', String(quickSurvey !== 'mood'));
  document.querySelectorAll('.quick-repeat-field').forEach(field => { field.hidden = quickSurvey !== 'repeat'; });
  document.querySelector('#path-genre-question').textContent = quickSurvey === 'mood' ? '¿Qué sonido te apetece hoy?' : '¿Qué sonido te apetece explorar?';
  document.querySelector('#path-mood-question').textContent = quickSurvey === 'mood' ? '¿Con qué energía quieres acompañar el día?' : '¿Qué quieres sentir al escuchar?';
  document.querySelector('#path-quiz-kicker').textContent = quickSurvey === 'repeat' ? '6 PREGUNTAS · 1 MINUTO' : quickSurvey === 'mood' ? '3 PREGUNTAS · 1 MINUTO' : `${pathMode.toLocaleUpperCase()} · 2 PREGUNTAS`;
  document.querySelector('#path-quiz-title').textContent = quickSurvey === 'repeat' ? '¿Cuánto repites?' : quickSurvey === 'mood' ? '¿Qué te apetece hoy?' : pathMode === 'Familiar Territory' ? 'Quédate cerca.' : pathMode === 'Crossover' ? 'Prueba una conexión nueva.' : 'Sal de tu zona conocida.';
  document.querySelector('.path-quiz-intro').textContent = quickSurvey === 'repeat' ? 'Seis decisiones rápidas para entender tu bucle y abrirlo un poco.' : quickSurvey === 'mood' ? 'Tres decisiones y una playlist para el momento que tienes ahora.' : 'Dos decisiones rápidas y una selección musical nueva.';
  pathForm.hidden = false; document.querySelector('#path-quiz-results').hidden = true; pathForm.reset(); pathError.textContent = '';
  document.querySelector('#mood-selection-caption').textContent = 'Elige un sonido y un estado de ánimo. La onda seguirá tu selección.';
  pathDialog.style.setProperty('--mood-motion', '1');
  applyLanguage();
  pathDialog.showModal();
}
document.querySelectorAll('[data-path-quiz]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  openPathQuiz(button.dataset.pathQuiz, button.dataset.quickSurvey || 'path');
}));
document.querySelectorAll('[name="repeat-frequency"]').forEach(radio => radio.addEventListener('change', () => {
  if (!radio.checked) return;
  const slider = document.querySelector('#path-distance-slider');
  const suggestedDistance = radio.value === 'Mucho' ? 0 : radio.value === 'Poco' ? 2 : 1;
  slider.value = String(suggestedDistance);
  const percent = suggestedDistance * 50;
  slider.style.setProperty('--range-progress', `${percent}%`);
}));
pathForm.addEventListener('change', event => {
  if (window.unloopQuickSurvey !== 'mood') return;
  const genres = [...pathForm.querySelectorAll('[name="path-genre"]:checked')].map(input => input.value);
  const mood = pathForm.querySelector('[name="path-mood"]:checked')?.value;
  const caption = document.querySelector('#mood-selection-caption');
  const moodLabel = pageLanguage === 'en' ? (languagePairs[mood] || mood) : mood;
  if (!genres.length && !mood) caption.textContent = t('Elige un sonido y un estado de ánimo. La onda seguirá tu selección.');
  else if (!genres.length) caption.textContent = pageLanguage === 'en' ? `${moodLabel}: now choose the sound you want to hear.` : `${moodLabel}: ahora elige el sonido que quieres escuchar.`;
  else if (!mood) caption.textContent = pageLanguage === 'en' ? `${genres.join(' · ')}: now choose how you want to feel.` : `${genres.join(' · ')}: ahora elige cómo quieres sentirte.`;
  else caption.textContent = pageLanguage === 'en' ? `Your loop today: ${genres.slice(0, 2).join(' · ')} · ${moodLabel}.` : `Tu loop de hoy: ${genres.slice(0, 2).join(' · ')} · ${moodLabel}.`;
  pathDialog.style.setProperty('--mood-motion', mood === 'Energía' || mood === 'Movimiento' ? '1.22' : mood === 'Desconectar' ? '.72' : '1');
});
document.querySelectorAll('[data-open-main-survey]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  const section = document.querySelector('#encuesta');
  section.classList.add('main-survey-open');
  document.querySelector('#main-survey-layout').hidden = false;
  document.querySelector('#results-preview').hidden = true;
  document.querySelector('#main-survey-layout').scrollIntoView({ behavior:'smooth', block:'start' });
  document.querySelector('#artist-query').focus({ preventScroll:true });
}));
document.querySelector('[data-close-main-survey]')?.addEventListener('click', () => {
  document.querySelector('#encuesta').classList.remove('main-survey-open');
  document.querySelector('#main-survey-layout').hidden = true;
  document.querySelector('#results-preview').hidden = false;
  document.querySelector('#encuesta').scrollIntoView({ behavior:'smooth', block:'start' });
});
const quickRoute = new URLSearchParams(location.search).get('express');
if (['Familiar Territory', 'Crossover', 'Out of Comfort'].includes(quickRoute)) setTimeout(() => openPathQuiz(quickRoute), 80);
document.querySelector('#path-quiz-close').addEventListener('click', () => { pathAudio.pause(); pathDialog.close(); });
pathDialog.addEventListener('click', event => { if (event.target === pathDialog) { pathAudio.pause(); pathDialog.close(); } });
pathForm.addEventListener('submit', async event => {
  event.preventDefault();
  const quickSurvey = window.unloopQuickSurvey || 'path';
  const genres = [...pathForm.querySelectorAll('[name="path-genre"]:checked')].map(input => input.value);
  if (!genres.length) { pathError.textContent = 'Elige al menos un sonido para orientar tus recomendaciones.'; return; }
  const selectedMood = pathForm.querySelector('[name="path-mood"]:checked')?.value;
  if (quickSurvey === 'mood' && !selectedMood) { pathError.textContent = 'Elige primero el mood que te apetece hoy.'; pathForm.querySelector('[name="path-mood"]')?.focus(); return; }
  const mood = selectedMood || 'Inspiración';
  const language = document.querySelector('#path-language').value;
  const distanceValues = ['Familiar Territory','Crossover','Out of Comfort'];
  const repeatDistance = distanceValues[Number(document.querySelector('#path-distance-slider')?.value ?? 1)] || pathMode;
  const artistSeed = quickSurvey === 'repeat' ? window.UnloopArtists.readNames(document.querySelector('#repeat-artist-seed').value) : [];
  const loop = { artists: artistSeed, genres, languages: language === 'Cualquier idioma' ? [] : [language], moods: [mood], distance: quickSurvey === 'repeat' ? repeatDistance : quickSurvey === 'mood' ? 'Crossover' : pathMode, picks: [] };
  pathMode = loop.distance;
  if (!window.UnloopSpotify?.isConnected()) {
    pathError.textContent = 'Conecta Spotify en «Inicia sesión» para consultar sus canciones y crear este loop.';
    document.querySelector('#sign-in-link').click();
    return;
  }
  const submit = pathForm.querySelector('[type="submit"]'); submit.disabled = true; submit.textContent = 'BUSCANDO TU LOOP…'; pathError.textContent = '';
  try {
    const catalog = await getCatalogRecommendations(loop);
    loop.picks = catalog.picks; loop.albums = catalog.albums; loop.recommendedArtists = catalog.artists;
    loop.artistSeeds = (catalog.artistSeeds || []).map(item => item.artistName); window.unloopPending = loop;
    document.querySelector('#path-track-recommendations').innerHTML = renderSongCards(loop.picks);
    document.querySelector('#path-album-recommendations').innerHTML = loop.albums.length ? renderMiniCards(loop.albums, 'ÁLBUM') : '<p class="catalog-empty">Prueba otro sonido para encontrar álbumes.</p>';
    document.querySelector('#path-artist-recommendations').innerHTML = loop.recommendedArtists.length ? renderMiniCards(loop.recommendedArtists, 'ARTISTA') : '<p class="catalog-empty">Prueba otro sonido para encontrar artistas.</p>';
    document.querySelector('#path-result-heading').textContent = quickSurvey === 'mood' ? `Tu momento: ${mood}` : pathMode === 'Familiar Territory' ? 'Nuevos sonidos familiares' : pathMode === 'Crossover' ? 'Un puente hacia otro sonido' : 'Fuera de tu loop habitual';
    pathPicks = loop.picks; try { localStorage.setItem('unloop_latest_recommendations', JSON.stringify(loop.picks)); } catch { /* Conserva los resultados durante esta visita. */ } playPathPick(Math.min(2, loop.picks.length - 1), false); pathForm.hidden = true; document.querySelector('#path-quiz-results').hidden = false; updateSurveyResultCard(quickSurvey === 'path' ? 'repeat' : quickSurvey, loop.picks.length, quickSurvey === 'mood' ? `${loop.picks.length} canciones para ${mood.toLocaleLowerCase()}` : `Playlist lista · ${loop.distance}`); applyLanguage();
  } catch (cause) { pathError.textContent = cause.message || 'No encontramos sugerencias. Prueba con otra combinación.'; }
  finally { submit.disabled = false; submit.innerHTML = 'ENCUENTRA MI SIGUIENTE LOOP <span>↗</span>'; applyLanguage(); }
});
document.querySelector('#path-track-recommendations').addEventListener('click', event => {
  const button = event.target.closest('[data-preview-index]'); if (button && !button.disabled) playPathPick(Number(button.dataset.previewIndex));
});
document.querySelector('#path-player-toggle').addEventListener('click', async () => {
  const button = document.querySelector('#path-player-toggle');
  if (!pathPicks[pathPickIndex]?.preview) {
    if (pathPicks[pathPickIndex]?.catalogUrl) window.open(pathPicks[pathPickIndex].catalogUrl, '_blank', 'noopener,noreferrer');
    return;
  }
  if (pathAudio.paused) { try { await pathAudio.play(); button.textContent = 'Ⅱ'; } catch { document.querySelector('#path-player-status').textContent = 'No se pudo reproducir'; } }
  else { pathAudio.pause(); button.textContent = '▶'; }
});
document.querySelector('#path-player-prev').addEventListener('click', () => playPathPick(pathPickIndex - 1));
document.querySelector('#path-player-next').addEventListener('click', () => playPathPick(pathPickIndex + 1));
pathAudio.addEventListener('ended', () => playPathPick(pathPickIndex + 1));
pathAudio.addEventListener('timeupdate', () => { document.querySelector('#path-player-progress').style.width = `${pathAudio.duration ? pathAudio.currentTime / pathAudio.duration * 100 : 0}%`; });
document.querySelector('#path-save-loop-button').addEventListener('click', () => window.UnloopSpotify?.saveSurveyLoop({ messageSelector: '#path-save-loop-message' }));
document.querySelector('#path-quiz-restart').addEventListener('click', () => { pathAudio.pause(); document.querySelector('#path-quiz-results').hidden = true; pathForm.hidden = false; pathForm.reset(); pathError.textContent = ''; applyLanguage(); });

// Scroll 04 · Cartas interactivas del Estudio UNLOOP.
const studioCards = [...document.querySelectorAll('.studio-card')];
let studioMode = 'Familiar Territory';
const studioDescriptions = {
  'Familiar Territory': 'Una ruta cercana: estilos, energía o voces que recuerdan a tus favoritos, con artistas nuevos por descubrir.',
  Crossover: 'Una mezcla con un pie en lo conocido y otro en un género vecino. Encuentra el hilo entre dos mundos.',
  'Out of Comfort': 'Una salida más atrevida hacia escenas y sonidos que quizá aún no forman parte de tu día a día.'
};
studioCards.forEach(card => card.addEventListener('click', () => {
  studioMode = card.dataset.mode;
  studioCards.forEach(item => item.classList.toggle('is-active', item === card));
  document.querySelector('#studio-description').textContent = studioDescriptions[studioMode];
  applyLanguage();
}));
document.querySelector('#studio-open-path')?.addEventListener('click', () => openPathQuiz(studioMode));

// Navegación global y scroll 03 · Despliegue exclusivo de niveles
const pathCards = [...document.querySelectorAll('.path-card')];
pathCards.forEach(card => card.addEventListener('toggle', () => {
  if (card.open) pathCards.forEach(other => { if (other !== card) other.open = false; });
}));

// Acceso y entrada al espacio personal
const loginDialog = document.querySelector('#login-dialog');
const loginMessage = document.querySelector('#login-message');
document.querySelector('#sign-in-link').addEventListener('click', event => {
  event.preventDefault();
  if (window.UnloopSpotify?.isConnected() || window.UnloopAuth?.isConnected()) {
    document.querySelector('#account-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  loginMessage.textContent = '';
  loginDialog.showModal();
});
if (new URLSearchParams(location.search).get('login') === '1') setTimeout(() => loginDialog.showModal(), 80);
document.querySelector('#login-close').addEventListener('click', () => loginDialog.close());
loginDialog.addEventListener('click', event => {
  if (event.target === loginDialog) loginDialog.close();
});
document.querySelector('#save-loop-button').addEventListener('click', () => window.UnloopSpotify?.saveSurveyLoop());
