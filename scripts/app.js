        // Sistema de internacionalización
        const i18n = {
            es: {
                legendTitle: "Leyenda",
                province: "Provincia",
                municipality: "Municipio",
                email: "Correo Electrónico",
                moreInfo: "Más información",
                website: "Sitio Web",
                categories: {
                    hiriak: "Capitales",
                    hotelak: "Hoteles",
                    museoak: "Museos",
                    aireportuak: "Aeropuertos",
                    jatetxeak: "Restaurantes",
                    turismoa: "Turismo"
                },
                categoryKeys: {
                    hiriak: "capitales",
                    hotelak: "hoteles",
                    museoak: "museos",
                    aireportuak: "aeropuertos",
                    jatetxeak: "restaurantes",
                    turismoa: "turismo"
                }
            },
            eu: {
                legendTitle: "Legenda",
                province: "Probintzia",
                municipality: "Udalerria",
                email: "Posta Elektronikoa",
                moreInfo: "Informazio gehiago",
                website: "Webgunea",
                categories: {
                    hiriak: "Hiriak",
                    hotelak: "Hotelak",
                    museoak: "Museoak",
                    aireportuak: "Aireportuak",
                    jatetxeak: "Jatetxeak",
                    turismoa: "Turismoa"
                },
                categoryKeys: {
                    hiriak: "hiriak",
                    hotelak: "hotelak",
                    museoak: "museoak",
                    aireportuak: "aireportuak",
                    jatetxeak: "jatetxeak",
                    turismoa: "turismoa"
                }
            }
        };

        // Estado global
        let currentLang = 'es';
        let mapa;
        let markers = [];
        let data;
        let tipo = "";
        let legend;
        let inicio = false;
        let infoWindowActivo;

        const iconBase = "https://maps.google.com/mapfiles/kml/shapes/";
        const icons = {
            hiriak: {
                name: "hiriak",
                icon: iconBase + "capital_big_highlight.png"
            },
            hotelak: {
                name: "hotelak",
                icon: iconBase + "lodging_maps.png"
            },
            museoak: {
                name: "museoak",
                icon: iconBase + "museum_maps.png"
            },
            aireportuak: {
                name: "aireportuak",
                icon: iconBase + "airports_maps.png"
            },
            jatetxeak: {
                name: "jatetxeak",
                icon: iconBase + "dining_maps.png"
            },
            turismoa: {
                name: "turismoa",
                icon: iconBase + "camera_maps.png"
            }
        };

        // Correcciones de coordenadas
        const correccionesCoordenadas = {
            "Conjunto Monumental de Iruña-Veleia": { lat: 42.8464, lng: -2.6679 },
            "Bidasoa Activa - Bidasoa Bizirik": { lat: 43.3390, lng: -1.7894 }
        };

        const LIMITES_EUSKADI = {
            latMin: 42.0,
            latMax: 43.5,
            lngMin: -3.5,
            lngMax: -1.5
        };

        function coordenadasValidas(lat, lng) {
            return lat >= LIMITES_EUSKADI.latMin && 
                   lat <= LIMITES_EUSKADI.latMax &&
                   lng >= LIMITES_EUSKADI.lngMin && 
                   lng <= LIMITES_EUSKADI.lngMax;
        }

        function t(key) {
            const keys = key.split('.');
            let value = i18n[currentLang];
            for (let k of keys) {
                value = value[k];
            }
            return value || key;
        }

        function cambiarIdioma(lang) {
            currentLang = lang;
            
            // Actualizar botones
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === lang);
            });

            // Actualizar título de leyenda
            document.getElementById('legend-title').textContent = t('legendTitle');
            
            // Actualizar leyenda
            actualizarLeyenda();
            
            // Si hay marcadores visibles, actualizar sus InfoWindows
            if (markers.length > 0) {
                // Los InfoWindows se actualizarán cuando se haga click
            }
        }

        function actualizarLeyenda() {
            const legendContainer = document.getElementById('legend');
            const items = legendContainer.querySelectorAll('div');
            
            items.forEach(item => {
                const link = item.querySelector('a');
                if (link) {
                    const categoria = link.getAttribute('data-category');
                    if (categoria) {
                        const texto = link.querySelector('.category-text');
                        if (texto) {
                            texto.textContent = t(`categories.${categoria}`);
                        }
                    }
                }
            });
        }

        function getGET() {
            const loc = document.location.href;
            if (loc.indexOf("?") > 0) {
                const getString = loc.split("?")[1];
                const GET = getString.split("&");
                const get = {};
                for (let i = 0; i < GET.length; i++) {
                    const tmp = GET[i].split("=");
                    get[tmp[0]] = unescape(decodeURI(tmp[1]));
                }
                return get;
            }
        }

        function initMap() {
            const LatLong = {
                lat: 42.9003479,
                lng: -2.593411
            };
            
            mapa = new google.maps.Map(document.getElementById("mapa"), {
                center: LatLong,
                zoom: 10
            });

            colocarLeyenda();
        }

        function colocarLeyenda() {
            legend = document.getElementById("legend");

            if (!inicio) {
                for (let key in icons) {
                    const type = icons[key];
                    const name = type.name;
                    const icon = type.icon;
                    const div = document.createElement("div");
                    
                    const enlace = document.createElement('a');
                    enlace.href = `?tipo=${name}`;
                    enlace.setAttribute('data-category', name);
                    
                    const img = document.createElement('img');
                    img.src = icon;
                    img.style.width = '20px';
                    img.style.height = '20px';
                    
                    const span = document.createElement('span');
                    span.className = 'category-text';
                    span.textContent = t(`categories.${name}`);
                    
                    enlace.appendChild(img);
                    enlace.appendChild(span);
                    div.appendChild(enlace);
                    legend.appendChild(div);
                }
                inicio = true;
            }

            mapa.controls[google.maps.ControlPosition.RIGHT_TOP].push(legend);
        }

        function cargarDatos(tipo) {
            let fichero;
            switch (tipo) {
                case "jatetxeak":
                case "restaurantes":
                    fichero = "https://opendata.euskadi.eus/contenidos/ds_recursos_turisticos/restaurantes_sidrerias_bodegas/opendata/restaurantes.json";
                    break;
                case "hotelak":
                case "hoteles":
                    fichero = "https://opendata.euskadi.eus/contenidos/ds_recursos_turisticos/hoteles_de_euskadi/opendata/alojamientos.json";
                    break;
                case "aireportuak":
                case "aeropuertos":
                    fichero = "https://opendata.euskadi.eus/contenidos/ds_recursos_turisticos/aeropuertos_euskadi/opendata/transporte.json";
                    break;
                case "museoak":
                case "museos":
                    fichero = "https://opendata.euskadi.eus/contenidos/ds_recursos_turisticos/museos_centros_interpretacion/opendata/museos.json";
                    break;
                case "turismoa":
                case "topturismo":
                    fichero = "https://opendata.euskadi.eus/contenidos/ds_recursos_turisticos/oficinas_turisticas_euskadi/opendata/oficinas-turismo.json";
                    break;
                case "hiriak":
                case "capitales":
                    fichero = "datoscapitales.json";
                    break;
            }
            return fichero;
        }

        async function cargarData(fichero) {
            const response = await fetch(fichero);
            const data = await response.json();
            return data;
        }

        async function cargarYmostrarDatos(fichero) {
            data = await cargarData(fichero);
            console.log('Datos cargados:', data);
            colocarPines(data, tipo);
        }

        function normalizarTipo(tipo) {
            const mapping = {
                'restaurantes': 'jatetxeak',
                'hoteles': 'hotelak',
                'museos': 'museoak',
                'aeropuertos': 'aireportuak',
                'capitales': 'hiriak',
                'topturismo': 'turismoa'
            };
            return mapping[tipo] || tipo;
        }

        function colocarPines(data, tipo) {
            // Limpiar marcadores anteriores
            markers.forEach(marker => marker.setMap(null));
            markers = [];

            const bounds = new google.maps.LatLngBounds();
            let contadorMarcadores = 0;

            const tipoNormalizado = normalizarTipo(tipo);

            data.forEach(element => {
                let estrellas = element.category || 0;
                let lat = element.latwgs84;
                let lng = element.lonwgs84;
                const nombre = element.documentName;
                const provincia = element.territory;
                const municipio = element.municipality;
                const marks = element.marks;
                const telefono = element.phone;
                const michelin = element.michelinStar || 0;
                const descripcion = element.templateType || element.documentDescription;
                const email = element.tourismEmail;
                const paginaWeb = element.web || element.webpage;

                if (lat && lng) {
                    lat = lat.toString().replace(",", ".");
                    lng = lng.toString().replace(",", ".");
                }

                let latNum = Number(lat);
                let lngNum = Number(lng);

                if (correccionesCoordenadas[nombre]) {
                    latNum = correccionesCoordenadas[nombre].lat;
                    lngNum = correccionesCoordenadas[nombre].lng;
                }

                if (!coordenadasValidas(latNum, lngNum)) {
                    console.warn(`Coordenadas inválidas para ${nombre}`);
                    return;
                }

                const coordenadas = { lat: latNum, lng: lngNum };

                // Filtros según tipo
                const debeCrearMarcador = 
                    ((tipoNormalizado === 'jatetxeak') && (michelin >= 1)) ||
                    ((tipoNormalizado === 'hotelak') && (estrellas >= 3)) ||
                    (['hiriak', 'museoak', 'aireportuak', 'turismoa'].includes(tipoNormalizado));

                if (debeCrearMarcador) {
                    const marker = new google.maps.Marker({
                        position: coordenadas,
                        map: mapa,
                        icon: icons[tipoNormalizado].icon,
                        tipo: tipoNormalizado
                    });

                    bounds.extend(coordenadas);
                    contadorMarcadores++;
                    markers.push(marker);

                    marker.addListener("click", () => {
                        if (infoWindowActivo) {
                            infoWindowActivo.close();
                        }

                        const infoWindow = crearInfoWindow(
                            nombre,
                            descripcion,
                            provincia,
                            municipio,
                            marks,
                            paginaWeb,
                            tipoNormalizado,
                            estrellas,
                            michelin,
                            email
                        );

                        infoWindow.open(mapa, marker);
                        infoWindowActivo = infoWindow;
                    });
                }
            });

            if (contadorMarcadores > 0) {
                mapa.fitBounds(bounds);
                if (contadorMarcadores === 1) {
                    google.maps.event.addListenerOnce(mapa, 'bounds_changed', function() {
                        mapa.setZoom(12);
                    });
                }
            }
        }

        function crearInfoWindow(nombre, descripcion, provincia, municipio, marks, paginaWeb, tipoEstablecimiento, estrellas, michelin, email) {
            // Procesar página web
            let url = paginaWeb;
            if (!url) {
                if (tipoEstablecimiento === 'jatetxeak') {
                    url = "https://www.restopolitan.es/restaurante/euskadi-49207.html";
                } else if (tipoEstablecimiento === 'museoak') {
                    url = "https://www.euskadi.eus/directorio-de-museos/web01-a2muszen/es/";
                }
            } else {
                if (url.startsWith('www')) {
                    url = "https://" + url;
                }
            }

            let markerInfo = `<div style="margin: 0; padding: 0 0 15px 0;">
                <h2 style="margin-top: 0; padding-top: 0;">${nombre}</h2>`;

            // Estrellas para hoteles y restaurantes
            if ((tipoEstablecimiento === 'jatetxeak') || (tipoEstablecimiento === 'hotelak')) {
                const stars = Number(estrellas);
                const michelines = Number(michelin);

                if ((tipoEstablecimiento === 'hotelak') && (stars >= 3)) {
                    markerInfo += '<div>';
                    for (let i = 0; i < stars; i++) {
                        markerInfo += `<img src='https://maps.google.com/mapfiles/kml/pal4/icon47.png' style='width:16px;height:16px;'>`;
                    }
                    markerInfo += '</div>';
                }

                if ((tipoEstablecimiento === 'jatetxeak') && (michelines > 0)) {
                    markerInfo += '<div style="color: #d4af37;">⭐ ';
                    for (let i = 0; i < michelines; i++) {
                        markerInfo += '★';
                    }
                    markerInfo += ' Michelin</div>';
                }
            }

/*             if (!['jatetxeak', 'hotelak', 'turismoa', 'hiriak'].includes(tipoEstablecimiento) && descripcion) {
                const desc = descripcion.replace(/<br>/g, '').replace(/<\/br>/g, '').substring(0, 150);
                // markerInfo += `<p style="margin: 10px 0;">${desc}...</p>`;
            } */

            markerInfo += `<p style="margin: 5px 0;"><b>${t('province')}</b>: ${provincia}</p>`;
            markerInfo += `<p style="margin: 5px 0;"><b>${t('municipality')}</b>: ${municipio} (${marks})</p>`;

            if (email) {
                markerInfo += `<p style="margin: 5px 0;"><b>${t('email')}</b>: ${email}</p>`;
            }

            markerInfo += `<p style="margin: 10px 0 0 0;"><b>${t('moreInfo')}</b>: <a href='${url}' target='_blank'>${t('website')}</a></p>`;
            markerInfo += '</div>';

            return new google.maps.InfoWindow({
                content: markerInfo
            });
        }

        // Event listeners
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                cambiarIdioma(btn.dataset.lang);
            });
        });

        // Inicialización
        window.onload = function() {
            const valores = getGET();
            if (valores) {
                tipo = valores['tipo'];
            }

            initMap();

            if (tipo) {
                const fichero = cargarDatos(tipo);
                if (fichero) {
                    cargarYmostrarDatos(fichero);
                }
            }
        };