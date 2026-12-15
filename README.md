# mapa-turistico · Mapa turístico de Euskadi

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Google Maps](https://img.shields.io/badge/Google%20Maps-JavaScript%20API-4285F4?logo=googlemaps&logoColor=white)
![Open Data Euskadi](https://img.shields.io/badge/Datos-Open%20Data%20Euskadi-E2001A)
![Licencia](https://img.shields.io/badge/Licencia-MIT-blue)

Mapa de **Google Maps** con recursos turísticos de **Euskadi**: **restaurantes con estrella Michelin**, **hoteles de 3 estrellas o más**, **museos**, **aeropuertos**, **oficinas de turismo** y las **tres capitales**. Los datos se descargan en directo de los ficheros JSON de [Open Data Euskadi](https://opendata.euskadi.eus/) (salvo las capitales, que están en el repositorio).

Es un sitio **estático**: un `index.html`, un `app.js` y un JSON local, sin dependencias ni paso de compilación. Existe una versión bilingüe (castellano/euskera) más reciente: [`mapa-elebiduna`](https://github.com/jsersan/mapa-elebiduna).

---

## Índice

1. [Características](#características)
2. [Cómo se usa](#cómo-se-usa)
3. [Tecnologías](#tecnologías)
4. [Estructura del repositorio](#estructura-del-repositorio)
5. [Requisitos previos](#requisitos-previos)
6. [Configurar la clave de Google Maps](#configurar-la-clave-de-google-maps)
7. [Instalación y ejecución local](#instalación-y-ejecución-local)
8. [Cómo funciona por dentro](#cómo-funciona-por-dentro)
9. [Los datos](#los-datos)
10. [Personalización](#personalización)
11. [Despliegue](#despliegue)
12. [Limitaciones conocidas y mejoras sugeridas](#limitaciones-conocidas-y-mejoras-sugeridas)
13. [Solución de problemas](#solución-de-problemas)
14. [Créditos](#créditos)
15. [Autor y licencia](#autor-y-licencia)

---

## Características

- Seis categorías con su propio icono: `capitales`, `museos`, `aeropuertos`, `restaurantes`, `topturismo` y `hoteles`.
- **Leyenda** en la esquina superior derecha del mapa; cada elemento es un enlace.
- Ficha informativa al pulsar un marcador: nombre, provincia, municipio, dirección, teléfono, email, estrellas o distinción Michelin y enlace a la web.
- Solo se mantiene **una ficha abierta a la vez**.
- Los datos de cada categoría se piden al servicio de Open Data Euskadi **solo cuando se elige esa categoría**.

## Cómo se usa

1. Abre la página: se ve el mapa de Euskadi (centro 42,9003 N, 2,5934 O; zoom 10) con la leyenda, **sin marcadores**.
2. Pulsa un elemento de la leyenda. La página se **vuelve a cargar** con `?tipo=<categoría>` en la dirección y muestra los puntos de esa categoría.
3. Pulsa un marcador para ver su ficha.

También puedes abrir directamente una categoría con su dirección, por ejemplo `index.html?tipo=museos`.

### Categorías y criterios de visualización

| Valor de `?tipo=` | Origen de los datos                                | Qué se muestra                                         |
| ----------------- | -------------------------------------------------- | ------------------------------------------------------ |
| `capitales`       | `datoscapitales.json` (local)                      | Las 3 capitales                                        |
| `museos`          | `museos.json` (Open Data Euskadi)                  | Todos los registros                                    |
| `aeropuertos`     | `transporte.json` (Open Data Euskadi)              | Todos los registros                                    |
| `topturismo`      | `oficinas-turismo.json` (Open Data Euskadi)        | Todos los registros                                    |
| `restaurantes`    | `restaurantes.json` (Open Data Euskadi)            | Solo los de `michelinStar` ≥ 1                         |
| `hoteles`         | `alojamientos.json` (Open Data Euskadi)            | Solo los de `category` ≥ 3 (estrellas)                 |
| `hospitales`      | `centros-salud.json` (Open Data Euskadi)           | **Nada** (ver [limitaciones](#limitaciones-conocidas-y-mejoras-sugeridas)) |

## Tecnologías

| Tecnología                 | Uso                                                              |
| -------------------------- | ---------------------------------------------------------------- |
| HTML5 y CSS                | Página, mapa y leyenda                                           |
| JavaScript (ES6, sin librerías) | Toda la lógica (`app.js`)                                   |
| Google Maps JavaScript API | Mapa, marcadores (`google.maps.Marker`), ventanas de información y control de leyenda |
| `fetch`                    | Descarga de los JSON                                             |
| Open Data Euskadi          | Fuente de los datos de turismo                                   |

## Estructura del repositorio

```
mapa-turistico/
├── index.html           # Página y carga de la API de Google Maps
├── app.js               # Lógica: parámetros de la URL, datos, leyenda, marcadores y fichas
├── datoscapitales.json  # Las tres capitales de Euskadi
├── LICENSE              # Licencia MIT
└── README.md
```

## Requisitos previos

- Un **navegador moderno** con acceso a Internet.
- Una **clave de la API de Google Maps** (ver siguiente sección).
- Un **servidor de ficheros estáticos** para desarrollo local: `datoscapitales.json` se carga con `fetch`, que los navegadores suelen bloquear con `file://`.
- Que los servicios de Open Data Euskadi estén disponibles y permitan peticiones desde el navegador (no se han podido comprobar desde el entorno donde se preparó este README).

## Configurar la clave de Google Maps

La página incluye el valor de ejemplo `APIKEY`. **El mapa no cargará hasta que pongas una clave válida.**

1. Entra en la [consola de Google Cloud](https://console.cloud.google.com/) y crea un proyecto (o usa uno existente).
2. Activa la API **Maps JavaScript API**.
3. Crea una **clave de API** en *APIs y servicios → Credenciales*.
4. Google Maps Platform exige asociar una **cuenta de facturación**. Consulta los precios y las cuotas gratuitas vigentes en la documentación de Google, porque cambian.
5. **Restringe la clave**:
   - *Restricción de aplicaciones*: **referentes HTTP (sitios web)**, con `http://localhost:8000/*` y tu dominio de producción.
   - *Restricción de API*: solo **Maps JavaScript API**.
6. En `index.html`, la etiqueta activa carga la API por **HTTP** (`http://maps.google.com/maps/api/js?key=APIKEY`). Sustitúyela por la versión HTTPS, que ya viene comentada justo debajo:

   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=TU_CLAVE" async defer></script>
   ```

> La clave queda visible en el código fuente de la página: la protección real es la restricción por referente. **No subas al repositorio una clave sin restringir** y, si alguna vez publicaste una por error, revócala y crea otra: borrarla de un commit posterior no la elimina del historial de Git.

## Instalación y ejecución local

```bash
# 1. Clonar el repositorio
git clone https://github.com/jsersan/mapa-turistico.git
cd mapa-turistico

# 2. Poner tu clave de Google Maps en index.html (ver sección anterior)

# 3. Servir los ficheros en local
python3 -m http.server 8000
# alternativa:  npx serve -l 8000
```

Abre <http://localhost:8000/> y pulsa una categoría de la leyenda.

## Cómo funciona por dentro

### Arranque (`window.onload`)

1. `getGET()` lee los parámetros de la dirección y obtiene `tipo`.
2. `cargarDatos(tipo)` devuelve la dirección del JSON correspondiente a esa categoría.
3. `cargarYmostrarDatos(...)` descarga el JSON con `fetch` y llama a `colocarPines(data, tipo)`.
4. `initMap()` crea el mapa (centro `42.9003479, -2.593411`, zoom 10).
5. `colocarLeyenda()` añade la leyenda como control del mapa (arriba a la derecha).

### Marcadores (`colocarPines`)

Para cada registro lee las coordenadas (`latwgs84` y `lonwgs84`, con **coma decimal**, que sustituye por un punto) y decide si lo pinta según la categoría (ver la tabla de [categorías](#categorías-y-criterios-de-visualización)). Cada marcador abre una ficha creada con `crearInfoWindow(...)`; al abrir otra, la anterior se cierra.

### Ficha (`crearInfoWindow`)

Muestra el nombre, la provincia, el municipio, el teléfono, el email, la descripción (para los tipos que no son restaurante, hotel, oficina de turismo ni capital) y, para restaurantes y hoteles, iconos de estrellas y distinciones Michelin. Para la web del establecimiento usa el campo `web` y le antepone `http://` cuando no lo tiene.

## Los datos

### `datoscapitales.json`

Lista de 3 registros con los campos `latwgs84`, `lonwgs84`, `territory`, `documentName`, `municipality`, `marks`, `documentDescription` y `web`:

| Capital               | Provincia (`territory`) | Coordenadas          |
| --------------------- | ----------------------- | -------------------- |
| Vitoria-Gasteiz       | Araba                   | 42,84641 / −2,667893 |
| Donostia-San Sebastian| Gipuzkoa                | 43,32074 / −1,98421  |
| Bilbo-Bilbao          | Vizcaya                 | 43,25696 / −2,923441 |

### Servicios de Open Data Euskadi

Las direcciones están escritas en `cargarDatos()` en `app.js` (todas bajo `opendata.euskadi.eus/contenidos/...`). Los campos que lee la aplicación son: `documentName` (nombre), `latwgs84`, `lonwgs84`, `territory`, `municipality`, `marks`, `phone`, `tourismEmail`, `web`, `category` (estrellas de los hoteles), `michelinStar`, `templateType` (descripción) y, para los hospitales, `webpage`.

> Los servicios y sus campos **no se han podido comprobar** desde el entorno donde se preparó este README (sin acceso a esas direcciones): la lista anterior es la que **lee el código**, no una descripción verificada de los datos. Consulta en [opendata.euskadi.eus](https://opendata.euskadi.eus/) su estado actual y sus condiciones de reutilización.

## Personalización

**Cambiar la vista inicial:** edita `LatLong` y `zoom` en `initMap()`.

**Cambiar los criterios de visualización:** modifica la condición de `colocarPines` (por ejemplo, `michelin >= 1` o `estrellas >= 3`).

**Añadir una categoría:** añade un `case` con su dirección en `cargarDatos()`, un elemento con su `name` e icono en `colocarLeyenda()` y la categoría en la condición de `colocarPines`.

**Cambiar los iconos:** edita las URL de iconos de `colocarLeyenda()` y de `colocarPines()`.

## Despliegue

Basta con un hosting de ficheros estáticos: sube `index.html`, `app.js` y `datoscapitales.json`. Antes de publicar:

1. Pon tu **clave de API** y cambia la carga de la API a **HTTPS** (ver arriba).
2. Añade el **dominio de producción** a las restricciones de la clave.
3. Sirve la página por **HTTPS**. Los navegadores bloquean los recursos `http://` en páginas HTTPS (contenido mixto), y este proyecto usa `http://` en la carga de la API de Google, en la mayoría de las direcciones de Open Data Euskadi y en varios iconos: habría que pasarlos a `https://` (comprobando que el servicio lo admite).

## Limitaciones conocidas y mejoras sugeridas

> Los puntos marcados con ✔ se comprobaron ejecutando la lógica real de `app.js` en un DOM simulado, con una API de Google Maps simulada y **datos sintéticos** con los campos que lee el código para los servicios de Open Data Euskadi. El dibujo real del mapa, esos servicios y la disponibilidad de los iconos externos **no** se han probado.

**Errores de comportamiento**

- ✔ **Al abrir la página sin `?tipo=`**, `tipo` vale `""`, `cargarDatos` no devuelve nada y la aplicación llama igualmente a `fetch(undefined)`: el navegador pide un fichero llamado `undefined`, y en la consola aparece un error de promesa no capturado. Lo mismo ocurre con un valor desconocido, como `?tipo=xyz`.
- ✔ **`?tipo=hospitales` no muestra nada.** Se descargan los datos, pero la condición de `colocarPines` no incluye los hospitales. La leyenda no tiene ese enlace; los hospitales se resolvieron en el repositorio [`hospitales-euskadi`](https://github.com/jsersan/hospitales-euskadi).
- ✔ **Enlaces a webs que empiezan por `www` rotos.** El código comprueba `paginaWeb.substr(1, 3) === 'www'` (desde la posición 1 en lugar de la 0), por lo que `www.ejemplo.eus` no se completa con `http://` y el enlace se interpreta como una ruta relativa de la propia página.
- ✔ **Enlaces `undefined`.** Si un museo, aeropuerto u oficina de turismo no tiene web, el enlace queda como `href='undefined'`. Se intenta dar una web por defecto a los museos, pero la comparación usa `tipo === "museo"` (singular) y la categoría real es `museos`, así que no se aplica.
- ✔ **HTML mal formado en el enlace de la web:** `<a href='…'< target='_blank'/a>…</p>`. Los navegadores lo interpretan y el enlace funciona, pero no se cierra el `</a>` y hay un `</p>` suelto.
- ✔ **No se validan las coordenadas.** Un registro con coordenadas erróneas (por ejemplo, fuera de Euskadi) se pinta donde indique (la versión [`mapa-elebiduna`](https://github.com/jsersan/mapa-elebiduna) sí las valida).
- Si falta `templateType` en un registro de museos, aeropuertos u otros tipos, la descripción mostraría el texto `undefined`.
- Cada clic en la leyenda **recarga toda la página** en lugar de cambiar de categoría sin recargar.

**Carga y seguridad de contenido**

- La API de Google se carga por **HTTP** (`http://maps.google.com/maps/api/js`) y la mayoría de las direcciones de Open Data Euskadi y varios iconos también (ver [Despliegue](#despliegue)).
- ✔ Al cargar la página se inyecta una etiqueta `<script>` que apunta a `top-euskadi.json` (resto de un enfoque basado en JSONP): se descarga como si fuera código y su contenido no se usa.
- `google.maps.Marker` está **obsoleto desde el 21/02/2024 (v3.56)** y Google recomienda migrar a `google.maps.marker.AdvancedMarkerElement`. La migración exige añadir `libraries=marker` a la URL del script y un `mapId` al crear el mapa. En la documentación consultada no aparece una fecha de retirada, pero conviene revisar el estado actual.
- Los iconos proceden de `maps.google.com/mapfiles/…`, un recurso heredado cuya disponibilidad futura no está garantizada (no se ha comprobado).
- Las fichas se construyen concatenando texto con datos externos y se insertan como HTML. Habría que escapar los valores.

**Código**

- Muchas variables globales implícitas (`telefono`, `stars`, `i`, `markerInfo`…), restos de código comentado y de una leyenda alternativa (`todos.html`, que no existe).
- Los datos de cada categoría se muestran en la consola con `console.log`.
- No hay tests ni *linter*.

**Mejoras posibles:** gestionar la ausencia de `?tipo=`, cambiar de categoría sin recargar, validar coordenadas, pasar todo a HTTPS, corregir la comprobación de las URL, mostrar hospitales, y marcadores avanzados.

## Solución de problemas

| Síntoma | Causa probable | Qué hacer |
| ------- | -------------- | --------- |
| Mapa gris o mensaje de Google de que la página no puede cargar Maps | Clave ausente (`APIKEY`), incorrecta o sin facturación | Pon tu clave y revisa la consola del navegador. |
| Consola: `InvalidKeyMapError`, `ApiNotActivatedMapError`, `BillingNotEnabledMapError` o `RefererNotAllowedMapError` | Clave no válida, API sin activar, sin facturación o dominio no permitido | Corrige la clave, activa la API, asocia la facturación o añade tu dominio. |
| El mapa no carga al publicar en HTTPS | El script de Google se pide por HTTP y el navegador lo bloquea | Usa la etiqueta HTTPS (ver [configuración](#configurar-la-clave-de-google-maps)). |
| Aparece el mapa pero ningún punto | No se ha elegido categoría | Pulsa un elemento de la leyenda. |
| Error en la consola al abrir sin `?tipo=` | Se llama a `fetch(undefined)` | Es el comportamiento conocido; elige una categoría. |
| No aparecen puntos de una categoría | El servicio de Open Data Euskadi no responde, bloquea el acceso desde el navegador o cambió de dirección | Abre la dirección del JSON en el navegador y revisa la consola. |
| `?tipo=hospitales` no muestra nada | El filtro de `colocarPines` no incluye hospitales | Usa [`hospitales-euskadi`](https://github.com/jsersan/hospitales-euskadi). |
| Un enlace de web no abre la página del establecimiento | Web sin `http://` que empieza por `www`, o dato ausente (`undefined`) | Ver [limitaciones](#limitaciones-conocidas-y-mejoras-sugeridas). |
| Error al cargar `datoscapitales.json` | La página se abrió con `file://` | Sirve los ficheros con un servidor local. |

## Créditos

- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript).
- Datos: [Open Data Euskadi](https://opendata.euskadi.eus/) (Gobierno Vasco). Consulta sus condiciones de reutilización y la atribución que exigen.

Cada recurso conserva su propia licencia y condiciones de uso.

## Autor y licencia

Proyecto de [**jsersan**](https://github.com/jsersan).

Licencia: [MIT](LICENSE). Cubre el código propio del repositorio. Los **datos** de Open Data Euskadi y `datoscapitales.json` no se incluyen en esa licencia y pueden tener la suya (ver [Los datos](#los-datos)).
