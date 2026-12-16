# mapa-elebiduna · Mapa turístico bilingüe de Euskadi (ES / EU)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Google Maps](https://img.shields.io/badge/Google%20Maps-JavaScript%20API-4285F4?logo=googlemaps&logoColor=white)
![Idiomas](https://img.shields.io/badge/Idiomas-ES%20%7C%20EU-blue)
![Licencia](https://img.shields.io/badge/Licencia-MIT-blue)

*Elebiduna* significa «bilingüe» en euskera. Este proyecto es una versión **en castellano y euskera** del mapa turístico de Euskadi [`mapa-turistico`](https://github.com/jsersan/mapa-turistico): un mapa de **Google Maps** con **restaurantes con estrella Michelin**, **hoteles de 3 estrellas o más**, **museos**, **aeropuertos**, **oficinas de turismo** y las **tres capitales**, con datos de [Open Data Euskadi](https://opendata.euskadi.eus/).

Es un sitio **estático** (un `index.html`, un JavaScript, una hoja de estilos y un JSON local), sin dependencias ni paso de compilación.

---

## Índice

1. [Características](#características)
2. [Cómo se usa](#cómo-se-usa)
3. [Diferencias con mapa-turistico](#diferencias-con-mapa-turistico)
4. [Tecnologías](#tecnologías)
5. [Estructura del repositorio](#estructura-del-repositorio)
6. [Requisitos previos](#requisitos-previos)
7. [Configurar la clave de Google Maps](#configurar-la-clave-de-google-maps)
8. [Instalación y ejecución local](#instalación-y-ejecución-local)
9. [Cómo funciona por dentro](#cómo-funciona-por-dentro)
10. [Los datos](#los-datos)
11. [Personalización](#personalización)
12. [Despliegue](#despliegue)
13. [Limitaciones conocidas y mejoras sugeridas](#limitaciones-conocidas-y-mejoras-sugeridas)
14. [Solución de problemas](#solución-de-problemas)
15. [Créditos](#créditos)
16. [Autor y licencia](#autor-y-licencia)

---

## Características

- **Interfaz en castellano y euskera**, con botones **ES / EU**: cambian el título y los elementos de la leyenda y las etiquetas de las fichas.
- Seis categorías con su icono: capitales, hoteles, museos, aeropuertos, restaurantes y turismo.
- **Leyenda** en el mapa, con un enlace por categoría.
- **Ficha informativa** al pulsar un marcador: nombre, provincia, municipio, dirección, teléfono, email, estrellas o distinción Michelin y un enlace a su web (bajo la etiqueta «Más información» / «Informazio gehiago»). Solo hay una ficha abierta a la vez.
- **Validación de coordenadas**: los puntos situados fuera de Euskadi se descartan.
- **Corrección manual** de las coordenadas de dos establecimientos.
- Encuadre automático del mapa a los puntos mostrados.
- Los datos de cada categoría se piden **solo cuando se elige** esa categoría.

## Cómo se usa

1. Abre la página: se ve el mapa de Euskadi (centro 42,9003 N, 2,5934 O; zoom 10) y la leyenda, **sin marcadores**.
2. Cambia de idioma con **ES / EU** si quieres.
3. Pulsa un elemento de la leyenda: la página se **recarga** con `?tipo=<categoría>` y muestra los puntos de esa categoría.
4. Pulsa un marcador para ver su ficha.

### Valores de `?tipo=`

Se aceptan los nombres en euskera y en castellano:

| Euskera (`?tipo=`) | Castellano (`?tipo=`) | Origen de los datos                    | Qué se muestra                        |
| ------------------ | --------------------- | -------------------------------------- | ------------------------------------- |
| `hiriak`           | `capitales`           | `datoscapitales.json` (local)          | Las 3 capitales                       |
| `museoak`          | `museos`              | `museos.json` (Open Data Euskadi)      | Todos los registros válidos           |
| `aireportuak`      | `aeropuertos`         | `transporte.json`                      | Todos los registros válidos           |
| `turismoa`         | `topturismo`          | `oficinas-turismo.json`                | Todos los registros válidos           |
| `jatetxeak`        | `restaurantes`        | `restaurantes.json`                    | Solo los de `michelinStar` ≥ 1        |
| `hotelak`          | `hoteles`             | `alojamientos.json`                    | Solo los de `category` ≥ 3 (estrellas) |

Ejemplo: `index.html?tipo=museoak`. Cualquier otro valor (por ejemplo, `hospitales`) no descarga ni muestra nada.

## Diferencias con mapa-turistico

| Aspecto                              | `mapa-turistico`                                    | `mapa-elebiduna`                                           |
| ------------------------------------ | --------------------------------------------------- | ---------------------------------------------------------- |
| Idiomas                              | Castellano                                          | Castellano y euskera                                       |
| Páginas sin `?tipo=`                 | Llama a `fetch(undefined)` y da un error en consola | No descarga nada                                           |
| Direcciones de Open Data Euskadi     | Casi todas por `http://`                            | Todas por `https://`                                       |
| Carga de la API de Google            | Por `http://`                                       | Por `https://`                                             |
| Coordenadas                          | Sin validación                                      | Validadas (caja de Euskadi) y con dos correcciones         |
| Webs que empiezan por `www`          | El enlace queda roto                                | Se completa con `https://`                                 |
| Museos sin web                       | Enlace `undefined`                                  | Enlace al directorio de museos de Euskadi                  |
| HTML del enlace de la web            | Mal formado (sin `</a>`), aunque funciona           | Correcto                                                   |
| Hospitales (`?tipo=hospitales`)      | Descarga datos pero no pinta nada                   | No está soportado                                          |

## Tecnologías

| Tecnología                 | Uso                                                                   |
| -------------------------- | --------------------------------------------------------------------- |
| HTML5 y CSS3               | Página, mapa, leyenda y selector de idioma (`css/styles.css`)         |
| JavaScript (ES6, sin librerías) | Toda la lógica (`scripts/app.js`)                                |
| Google Maps JavaScript API | Mapa, marcadores (`google.maps.Marker`), ventanas de información y control de leyenda |
| `fetch`                    | Descarga de los JSON                                                  |
| Open Data Euskadi          | Fuente de los datos de turismo                                        |

## Estructura del repositorio

```
mapa-elebiduna/
├── index.html           # Página, selector de idioma, mapa y leyenda
├── scripts/
│   └── app.js           # Idiomas, parámetros, datos, leyenda, marcadores y fichas
├── css/
│   └── styles.css       # Estilos del mapa, la leyenda, los botones de idioma y las fichas
├── datoscapitales.json  # Las tres capitales (idéntico al de mapa-turistico)
├── LICENSE              # Licencia MIT
└── README.md
```

## Requisitos previos

- Un **navegador moderno** con acceso a Internet.
- Una **clave de la API de Google Maps** (ver siguiente sección).
- Un **servidor de ficheros estáticos** para desarrollo local: `datoscapitales.json` se carga con `fetch`, que los navegadores suelen bloquear con `file://`.
- Que los servicios de Open Data Euskadi estén disponibles y permitan peticiones desde el navegador (no se han podido comprobar desde el entorno donde se preparó este README).

## Configurar la clave de Google Maps

`index.html` incluye el valor de ejemplo `APIKEY`. **El mapa no cargará hasta que pongas una clave válida.**

1. Entra en la [consola de Google Cloud](https://console.cloud.google.com/) y crea un proyecto (o usa uno existente).
2. Activa la API **Maps JavaScript API**.
3. Crea una **clave de API** en *APIs y servicios → Credenciales*.
4. Google Maps Platform exige asociar una **cuenta de facturación**. Consulta los precios y las cuotas gratuitas vigentes en la documentación de Google, porque cambian.
5. **Restringe la clave**:
   - *Restricción de aplicaciones*: **referentes HTTP (sitios web)**, con `http://localhost:8000/*` y tu dominio de producción.
   - *Restricción de API*: solo **Maps JavaScript API**.
6. En `index.html`, sustituye `APIKEY`:

   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=TU_CLAVE"></script>
   ```

> La clave queda visible en el código fuente de la página: la protección real es la restricción por referente. **No subas al repositorio una clave sin restringir** y, si alguna vez publicaste una por error, revócala y crea otra: borrarla de un commit posterior no la elimina del historial de Git.

## Instalación y ejecución local

```bash
# 1. Clonar el repositorio
git clone https://github.com/jsersan/mapa-elebiduna.git
cd mapa-elebiduna

# 2. Poner tu clave de Google Maps en index.html (ver sección anterior)

# 3. Servir los ficheros en local
python3 -m http.server 8000
# alternativa:  npx serve -l 8000
```

Abre <http://localhost:8000/> y pulsa una categoría de la leyenda.

## Cómo funciona por dentro

### Arranque (`window.onload`)

1. `getGET()` lee `tipo` de la dirección.
2. `initMap()` crea el mapa (centro `42.9003479, -2.593411`, zoom 10).
3. `colocarLeyenda()` añade la leyenda como control del mapa, con los textos del idioma activo.
4. Si hay `tipo`, `cargarDatos(tipo)` devuelve la dirección del JSON (o nada, si el tipo no se reconoce) y `cargarYmostrarDatos(...)` descarga los datos y los pinta.

### Idiomas

Un diccionario `i18n` con `es` y `eu` contiene el título de la leyenda, las etiquetas de la ficha (`province`, `municipality`, `email`, `moreInfo`, `website`) y los nombres de las categorías. `currentLang` vale `es` al empezar y `cambiarIdioma(lang)` lo cambia, actualiza el título, vuelve a dibujar la leyenda y marca el botón activo. Las etiquetas de la ficha se toman del idioma **en el momento de pulsar el marcador**.

Los nombres internos de las categorías están en euskera (`hiriak`, `hotelak`, `museoak`, `aireportuak`, `jatetxeak`, `turismoa`); `normalizarTipo()` convierte a ellos los nombres en castellano.

### Marcadores

Para cada registro lee las coordenadas (`latwgs84` y `lonwgs84`, con coma decimal), aplica la corrección manual si el nombre coincide, **descarta los puntos fuera de la caja de Euskadi** y decide si lo pinta según la categoría (ver [Valores de `?tipo=`](#valores-de-tipo)). Después encuadra el mapa a los marcadores con `fitBounds`.

| Elemento                      | Valor                                                                     |
| ----------------------------- | ------------------------------------------------------------------------- |
| Caja de Euskadi               | Latitud de 42,0 a 43,5 · Longitud de −3,5 a −1,5                          |
| Corrección manual             | «Conjunto Monumental de Iruña-Veleia» → 42,8464 / −2,6679 · «Bidasoa Activa - Bidasoa Bizirik» → 43,3390 / −1,7894 |

### Ficha

Muestra el nombre, la provincia, el municipio, el teléfono, el email (si existe), las estrellas de hoteles y restaurantes (con iconos), la distinción Michelin y el enlace a la web («Más información: Sitio Web» / «Informazio gehiago: Webgunea»). La web se toma del campo `web` y se completa con `https://` si falta. Para restaurantes y museos sin web se usa un enlace por defecto (una página de restaurantes de Euskadi y el directorio de museos de Euskadi, respectivamente).

## Los datos

### `datoscapitales.json`

Es **idéntico** al de `mapa-turistico`: 3 registros con los campos `latwgs84`, `lonwgs84`, `territory`, `documentName`, `municipality`, `marks`, `documentDescription` y `web`.

| Capital                | Provincia (`territory`) | Coordenadas          |
| ---------------------- | ----------------------- | -------------------- |
| Vitoria-Gasteiz        | Araba                   | 42,84641 / −2,667893 |
| Donostia-San Sebastian | Gipuzkoa                | 43,32074 / −1,98421  |
| Bilbo-Bilbao           | Vizcaya                 | 43,25696 / −2,923441 |

### Servicios de Open Data Euskadi

Las direcciones están escritas en `cargarDatos()` (todas por `https://` y bajo `opendata.euskadi.eus/contenidos/...`). Los campos que lee la aplicación son: `documentName` (nombre), `latwgs84`, `lonwgs84`, `territory`, `municipality`, `phone`, `tourismEmail`, `web`, `category` (estrellas de los hoteles), `michelinStar` y `templateType`.

> Los servicios y sus campos **no se han podido comprobar** desde el entorno donde se preparó este README (sin acceso a esas direcciones): la lista anterior es la que **lee el código**, no una descripción verificada de los datos. Consulta en [opendata.euskadi.eus](https://opendata.euskadi.eus/) su estado actual y sus condiciones de reutilización.

## Personalización

**Cambiar la vista inicial:** edita `LatLong` y `zoom` en `initMap()`.

**Añadir un idioma:** añade un bloque en `i18n` (copiando el de `eu`), un botón con `data-lang` en `index.html` y los nombres de categoría correspondientes.

**Añadir una categoría:** añade sus nombres en `cargarDatos()`, `normalizarTipo()`, `i18n` (`categories` y `categoryKeys`), la leyenda y la condición de pintado.

**Ajustar la caja de coordenadas o las correcciones:** edita `LIMITES_EUSKADI` y `correccionesCoordenadas`.

## Despliegue

Basta con un hosting de ficheros estáticos: sube `index.html`, `scripts/`, `css/` y `datoscapitales.json`. Antes de publicar:

1. Pon tu **clave de API** y añade el **dominio de producción** a las restricciones.
2. Sirve la página por **HTTPS** (el proyecto ya usa `https://` para la API de Google y para los servicios de datos, pero los iconos de la ficha y de los marcadores deben comprobarse).
3. Comprueba que los servicios de Open Data Euskadi siguen disponibles.

## Limitaciones conocidas y mejoras sugeridas

> Los puntos marcados con ✔ se comprobaron ejecutando la lógica real de `scripts/app.js` en un DOM simulado, con una API de Google Maps simulada y **datos sintéticos** con los campos que lee el código. El dibujo real del mapa, los servicios de Open Data Euskadi y la disponibilidad de los iconos externos **no** se han probado.

**Idiomas**

- **El idioma no se conserva al cambiar de categoría.** Cada enlace de la leyenda recarga la página con `?tipo=…` y `currentLang` vuelve a valer `es`. El código no guarda el idioma ni en la dirección ni en el navegador, y no admite un parámetro `?lang=` (a diferencia de [`luxury`](https://github.com/jsersan/luxury)).
- ✔ Al pulsar **EU**, el título y los elementos de la leyenda pasan a euskera («Legenda», «Hiriak», «Hotelak»…) y las fichas que se abran después usan las etiquetas en euskera («Probintzia», «Udalerria», «Informazio gehiago»).
- Algunos textos de la ficha no se traducen (por ejemplo, las URL por defecto apuntan a páginas en castellano).

**Datos y marcadores**

- ✔ **`?tipo=hospitales` no está soportado:** no se descarga nada y no aparece ningún marcador, igual que con cualquier valor desconocido.
- ✔ **Enlaces `undefined`.** Si un hotel, aeropuerto u oficina de turismo no tiene web, el enlace queda como `href='undefined'`. (Restaurantes y museos sin web sí tienen enlace por defecto.)
- ✔ **Puntos descartados sin aviso.** Un registro fuera de la caja de Euskadi (latitud 42–43,5 / longitud −3,5 a −1,5) o sin coordenadas válidas se omite sin ningún mensaje.
- La corrección de «Conjunto Monumental de Iruña-Veleia» coloca el marcador en 42,8464 / −2,6679, prácticamente las mismas coordenadas que `datoscapitales.json` da para el centro de Vitoria-Gasteiz. Conviene comprobar que esa es la ubicación deseada.
- Los datos externos no se han podido verificar: cambios de dirección, de campos o de política de acceso (CORS) en Open Data Euskadi harían que no se mostraran puntos.

**API de Google y recursos externos**

- `google.maps.Marker` está **obsoleto desde el 21/02/2024 (v3.56)** y Google recomienda migrar a `google.maps.marker.AdvancedMarkerElement`. La migración exige añadir `libraries=marker` a la URL del script y un `mapId` al crear el mapa. En la documentación consultada no aparece una fecha de retirada, pero conviene revisar el estado actual.
- Los iconos proceden de `maps.google.com/mapfiles/…`, un recurso heredado cuya disponibilidad futura no está garantizada (no se ha comprobado).
- La API se carga sin `async` ni *callback*: si el script de Google falla, `initMap` lanza un error y no se muestra nada.

**Interfaz y código**

- Cada clic en la leyenda **recarga toda la página** en lugar de cambiar de categoría sin recargar.
- Las fichas se construyen concatenando texto con datos externos y se insertan como HTML. Habría que escapar los valores.
- No hay tests ni *linter*.

**Mejoras posibles:** conservar el idioma (en la URL o en `localStorage`), cambiar de categoría sin recargar, avisar cuando se descartan puntos, añadir el resto de categorías de Open Data Euskadi, y marcadores avanzados.

## Solución de problemas

| Síntoma | Causa probable | Qué hacer |
| ------- | -------------- | --------- |
| Mapa gris o mensaje de Google de que la página no puede cargar Maps | Clave ausente (`APIKEY`), incorrecta o sin facturación | Pon tu clave y revisa la consola del navegador. |
| Consola: `InvalidKeyMapError`, `ApiNotActivatedMapError`, `BillingNotEnabledMapError` o `RefererNotAllowedMapError` | Clave no válida, API sin activar, sin facturación o dominio no permitido | Corrige la clave, activa la API, asocia la facturación o añade tu dominio. |
| Aparece el mapa pero ningún punto | No se ha elegido categoría | Pulsa un elemento de la leyenda. |
| Al elegir una categoría la página vuelve a estar en castellano | El idioma no se conserva tras la recarga | Vuelve a pulsar **EU** (ver [limitaciones](#limitaciones-conocidas-y-mejoras-sugeridas)). |
| No aparecen puntos de una categoría | El servicio de Open Data Euskadi no responde, bloquea el acceso desde el navegador o cambió de dirección | Abre la dirección del JSON en el navegador y revisa la consola. |
| `?tipo=hospitales` no muestra nada | No está soportado | Usa [`hospitales-euskadi`](https://github.com/jsersan/hospitales-euskadi). |
| Un enlace de web no abre nada útil | El dato de web no existe (`undefined`) | Ver [limitaciones](#limitaciones-conocidas-y-mejoras-sugeridas). |
| Error al cargar `datoscapitales.json` | La página se abrió con `file://` | Sirve los ficheros con un servidor local. |

## Créditos

- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript).
- Datos: [Open Data Euskadi](https://opendata.euskadi.eus/) (Gobierno Vasco). Consulta sus condiciones de reutilización y la atribución que exigen.

Cada recurso conserva su propia licencia y condiciones de uso.

## Autor y licencia

Proyecto de [**jsersan**](https://github.com/jsersan).

Licencia: [MIT](LICENSE). Cubre el código propio del repositorio. Los **datos** de Open Data Euskadi y `datoscapitales.json` no se incluyen en esa licencia y pueden tener la suya (ver [Los datos](#los-datos)).

Licencia: [MIT](LICENSE). Cubre el código propio del repositorio. Los **datos** de Open Data Euskadi y `datoscapitales.json` no se incluyen en esa licencia y pueden tener la suya (ver [Los datos](#los-datos)).
