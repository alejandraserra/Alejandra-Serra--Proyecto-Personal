# Excel compartido de UNLOOP (Google Sheets)

La web está en GitHub Pages, que no guarda datos. Para reunir en un mismo sitio la información de todas las personas que usan UNLOOP, la web envía sus datos a una hoja de Google Sheets a través de `registros.gs`.

## Qué se guarda

Una fila por persona: nombre, email, edad, app de música, géneros favoritos, cómo se registró, top de artistas y canciones de Spotify, top del historial subido de Apple Music o Amazon Music, respuestas de las encuestas, resultados, índice de bucle, playlist mood, Mi lista y los artistas que ya conocía. Quien entra como anónimo no se guarda. La contraseña nunca se guarda tal cual: llega cifrada (SHA-256) en la columna «Clave (cifrada)».

Los datos van a la pestaña **Registros** (abajo, junto a «Hoja 1»). «Hoja 1» se puede borrar.

La hoja se descarga como Excel en Archivo → Descargar → Microsoft Excel (.xlsx).

## Iniciar sesión desde cualquier dispositivo

Al iniciar sesión, la web manda a la hoja el ID de la cuenta y la contraseña cifrada. Si coinciden, la hoja devuelve los datos de esa persona (sin la clave) y la web los recupera. Así se puede entrar desde otro navegador o desde el móvil.

## Cómo aprende la web

La web pide a la hoja solo recuentos anónimos: cuántas personas han guardado cada artista y cuántas ya lo conocían. Con eso sube en las recomendaciones a los artistas que más gustan y muestra «Lo han guardado X personas en UNLOOP». Nunca se envían nombres ni emails a la web.

## Cómo conectarla (una vez)

1. Crea una hoja de cálculo nueva en Google Sheets, por ejemplo «UNLOOP registros».
2. Ve a Extensiones → Apps Script, borra lo que haya y pega el contenido de `registros.gs`. Guarda.
3. Pulsa Implementar → Nueva implementación → tipo «Aplicación web».
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. Autoriza los permisos y copia la URL que termina en `/exec`.
5. Pega esa URL en `javascript/unloop.js`, en `const SHEET_URL=''`, y sube el cambio a GitHub.

Si cambias `registros.gs`, vuelve a Implementar → Gestionar implementaciones → editar → nueva versión, para que la URL siga funcionando.
