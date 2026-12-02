"use strict";
const API_LOCAL_URL = "data/rutas.json";
const RUTAS_STORAGE_FAV = "ecoruta_favoritos";
const STORAGE_FILTRO_CAT = "ecoruta_filtro_categoria";
const STORAGE_FILTRO_BUSQ = "ecoruta_filtro_busqueda";
let rutasCargadas = [];
let categoriaSeleccionada = sessionStorage.getItem(STORAGE_FILTRO_CAT) || "Todas";
const GALERIAS_ACTIVIDADES = {
    1: [
        "assets/imagenes/Sendero/sendero.jpg",
        "assets/imagenes/Sendero/sendero2.jpg",
        "assets/imagenes/Sendero/sendero3.jpg",
        "assets/imagenes/Sendero/sendero4.jpg"
    ],
    2: [
        "assets/imagenes/Museo/museo.jpg",
        "assets/imagenes/Museo/museo2.jpg",
        "assets/imagenes/Museo/museo3.jpg",
        "assets/imagenes/Museo/museo4.jpg"
    ],
    3: [
        "assets/imagenes/Feria/feria.jpg",
        "assets/imagenes/Feria/feria2.jpg",
        "assets/imagenes/Feria/feria3.jpg",
        "assets/imagenes/Feria/feria4.jpg"
    ]
};
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}
function normalizarImagen(rutaImg) {
    if (!rutaImg)
        return "assets/imagenes/Sendero/sendero.jpg";
    if (rutaImg.startsWith("../assets/"))
        return rutaImg.replace("../", "");
    return rutaImg;
}
const GALERIAS_POR_CARPETA = {
    Sendero: ["assets/imagenes/Sendero/sendero.jpg", "assets/imagenes/Sendero/sendero2.jpg", "assets/imagenes/Sendero/sendero3.jpg", "assets/imagenes/Sendero/sendero4.jpg"],
    Museo: ["assets/imagenes/Museo/museo.jpg", "assets/imagenes/Museo/museo2.jpg", "assets/imagenes/Museo/museo3.jpg", "assets/imagenes/Museo/museo4.jpg"],
    Feria: ["assets/imagenes/Feria/feria.jpg", "assets/imagenes/Feria/feria2.jpg", "assets/imagenes/Feria/feria3.jpg", "assets/imagenes/Feria/feria4.jpg"],
    Feria_Pinto: ["assets/imagenes/Feria_Pinto/feria.jpg.jpg", "assets/imagenes/Feria_Pinto/feria2.jpg.jpg", "assets/imagenes/Feria_Pinto/feria3.jpg.jpg", "assets/imagenes/Feria_Pinto/feria4.jpg.jpg"],
    Isla_Cautin: ["assets/imagenes/Isla_Cautin/Isla1.jpg", "assets/imagenes/Isla_Cautin/Isla2.jpg", "assets/imagenes/Isla_Cautin/Isla3.jpg", "assets/imagenes/Isla_Cautin/Isla4.jpg"],
    Conguillio: ["assets/imagenes/Conguillio/Conguillio1.jpg", "assets/imagenes/Conguillio/Conguillio2.jpg", "assets/imagenes/Conguillio/Conguillio3.jpg", "assets/imagenes/Conguillio/Conguillio4.jpg"],
    Villarrica: ["assets/imagenes/Villarrica/villarrica.jpg", "assets/imagenes/Villarrica/villarrica2.jpg", "assets/imagenes/Villarrica/villarrica3.jpg", "assets/imagenes/Villarrica/villarrica4.jpg"],
    Huerquehue: ["assets/imagenes/Huerquehue/huerquehue.jpg", "assets/imagenes/Huerquehue/huerquehue2.jpg", "assets/imagenes/Huerquehue/huerquehue3.jpg", "assets/imagenes/Huerquehue/huerquehue4.jpg"],
    Malalcahuello: ["assets/imagenes/Malalcahuello/malalcahuello.jpg", "assets/imagenes/Malalcahuello/malalcahuello2.jpg", "assets/imagenes/Malalcahuello/malalcahuello3.jpg", "assets/imagenes/Malalcahuello/malalcahuello4.jpg"],
    Nahuelbuta: ["assets/imagenes/Nahuelbuta/nahuelbuta.jpg", "assets/imagenes/Nahuelbuta/nahuelbuta2.jpg", "assets/imagenes/Nahuelbuta/nahuelbuta3.jpg", "assets/imagenes/Nahuelbuta/nahuelbuta4.jpg"],
    Tolhuaca: ["assets/imagenes/Tolhuaca/tolhuaca.jpg", "assets/imagenes/Tolhuaca/tolhuaca2.jpg", "assets/imagenes/Tolhuaca/tolhuaca3.jpg", "assets/imagenes/Tolhuaca/tolhuaca4.jpg"],
    Valle_Luna: ["assets/imagenes/Valle_Luna/valle_luna.jpg", "assets/imagenes/Valle_Luna/valle_luna2.jpg", "assets/imagenes/Valle_Luna/valle_luna3.jpg", "assets/imagenes/Valle_Luna/valle_luna4.jpg"],
    La_Campana: ["assets/imagenes/La_Campana/campana.jpg", "assets/imagenes/La_Campana/campana2.jpg", "assets/imagenes/La_Campana/campana3.jpg", "assets/imagenes/La_Campana/campana4.jpg"],
    Siete_Tazas: ["assets/imagenes/Siete_Tazas/siete_tazas.jpg", "assets/imagenes/Siete_Tazas/siete_tazas2.jpg", "assets/imagenes/Siete_Tazas/siete_tazas3.jpg", "assets/imagenes/Siete_Tazas/siete_tazas4.jpg"],
    Petrohue: ["assets/imagenes/Petrohue/petrohue.jpg", "assets/imagenes/Petrohue/petrohue2.jpg", "assets/imagenes/Petrohue/petrohue3.jpg", "assets/imagenes/Petrohue/petrohue4.jpg"],
    Chiloe: ["assets/imagenes/Chiloe/chiloe.jpg", "assets/imagenes/Chiloe/chiloe2.jpg", "assets/imagenes/Chiloe/chiloe3.jpg", "assets/imagenes/Chiloe/chiloe4.jpg"],
    Queulat: ["assets/imagenes/Queulat/queulat.jpg", "assets/imagenes/Queulat/queulat2.jpg", "assets/imagenes/Queulat/queulat3.jpg", "assets/imagenes/Queulat/queulat4.jpg"],
    Torres_Paine: ["assets/imagenes/Torres_Paine/torres_paine.jpg", "assets/imagenes/Torres_Paine/torres_paine2.jpg", "assets/imagenes/Torres_Paine/torres_paine3.jpg", "assets/imagenes/Torres_Paine/torres_paine4.jpg"],
    Valdivia: ["assets/imagenes/Valdivia/Valdivia.jpg", "assets/imagenes/Valdivia/Valdivia2.jpg", "assets/imagenes/Valdivia/Valdivia3.jpg", "assets/imagenes/Valdivia/Valdivia4.jpg"]
};
function obtenerImagenesRuta(ruta) {
    const principal = normalizarImagen(ruta.imagen);
    if (Array.isArray(ruta.imagenes) && ruta.imagenes.length > 1) {
        return ruta.imagenes.map(normalizarImagen);
    }
    const matchCarpeta = principal.match(/assets\/imagenes\/([^/]+)\//);
    if (matchCarpeta && GALERIAS_POR_CARPETA[matchCarpeta[1]]) {
        return GALERIAS_POR_CARPETA[matchCarpeta[1]];
    }
    if (GALERIAS_ACTIVIDADES[ruta.id]) {
        return GALERIAS_ACTIVIDADES[ruta.id];
    }
    return [principal];
}
// --- Gestión de Favoritos (LocalStorage) ---
function rutasObtenerFav() {
    try {
        const raw = localStorage.getItem(RUTAS_STORAGE_FAV);
        if (!raw)
            return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed)
            ? parsed.filter((id) => typeof id === "number")
            : [];
    }
    catch {
        return [];
    }
}
function rutasAlternarFav(id) {
    const favoritos = rutasObtenerFav();
    const existe = favoritos.includes(id);
    const actualizados = existe
        ? favoritos.filter((item) => item !== id)
        : [...favoritos, id];
    localStorage.setItem(RUTAS_STORAGE_FAV, JSON.stringify(actualizados));
    return !existe;
}
// --- Estados visuales de Carga y Error en API ---
function mostrarEstadoCarga(contenedor, contador) {
    if (contador)
        contador.textContent = "Cargando...";
    if (!contenedor)
        return;
    contenedor.innerHTML = `
    <div class="estado-api estado-cargando" role="status" aria-live="polite" style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: #2e7d32;">
      <p style="font-weight: 600; margin-bottom: 0.35rem;">Cargando rutas y actividades sustentables...</p>
      <small style="color: #555;">Conectando con el catálogo de EcoRuta Temuco</small>
    </div>
  `;
}
function mostrarEstadoError(contenedor, contador, mensajeError, alReintentar) {
    if (contador)
        contador.textContent = "Error de carga";
    if (!contenedor)
        return;
    contenedor.innerHTML = `
    <div class="estado-api estado-error" role="alert" style="grid-column: 1 / -1; text-align: center; padding: 2rem; background: #fff5f5; border: 1px solid #feb2b2; border-radius: 12px; color: #9b2c2c;">
      <p style="font-weight: 700; margin-bottom: 0.4rem;">No se pudieron cargar las rutas en este momento</p>
      <p style="font-size: 0.9rem; margin-bottom: 1rem;">${mensajeError}</p>
      <button type="button" id="btn-reintentar-api" style="padding: 0.55rem 1.2rem; border-radius: 8px; border: none; background: #2e7d32; color: #fff; font-weight: 600; cursor: pointer;">
        Reintentar carga
      </button>
    </div>
  `;
    const btnReintentar = document.getElementById("btn-reintentar-api");
    if (btnReintentar) {
        btnReintentar.addEventListener("click", alReintentar);
    }
}
async function obtenerRutasDesdeAPI() {
    let rutasLocales = [];
    let rutasBackend = [];
    try {
        const respLocal = await fetch(API_LOCAL_URL);
        if (respLocal.ok) {
            rutasLocales = (await respLocal.json());
        }
    }
    catch { }
    if (rutasLocales.length === 0 && rutasBackend.length === 0) {
        return {
            ok: false,
            datos: [],
            error: "No se pudo conectar con el catálogo local ni con la base de datos."
        };
    }
    const nombresBackend = new Set(rutasBackend.map((r) => r.nombre.toLowerCase()));
    const localesSinDuplicar = rutasLocales.filter((r) => !nombresBackend.has(r.nombre.toLowerCase()));
    return {
        ok: true,
        datos: [...rutasBackend, ...localesSinDuplicar]
    };
}
function filtrarRutas(rutas, categoria, terminoBusqueda) {
    const termino = normalizarTexto(terminoBusqueda.trim());
    const favoritos = rutasObtenerFav();
    return rutas.filter((ruta) => {
        const coincideCat = categoria === "Todas" ||
            (categoria === "Favoritas"
                ? favoritos.includes(ruta.id)
                : ruta.categoria === categoria);
        const textoCompleto = normalizarTexto(`${ruta.nombre} ${ruta.categoria} ${ruta.ubicacion} ${ruta.detalle} ${ruta.dificultad} ${ruta.emprendimiento_nombre || ""}`);
        const coincideTexto = !termino || textoCompleto.includes(termino);
        return coincideCat && coincideTexto;
    });
}
function iniciarCarruselTarjeta(contenedor, listaImagenes, cardIdx) {
    const imgPrincipal = contenedor.querySelector("img");
    if (!imgPrincipal)
        return;
    imgPrincipal.classList.add("activa");
    if (!Array.isArray(listaImagenes) || listaImagenes.length <= 1) {
        return;
    }
    const imagenes = [imgPrincipal];
    const dotsBox = document.createElement("div");
    dotsBox.className = "carrusel-dots";
    listaImagenes.forEach((rutaImg, idx) => {
        if (idx > 0) {
            const img = document.createElement("img");
            img.src = rutaImg;
            img.alt = `${imgPrincipal.alt} (${idx + 1})`;
            img.loading = "lazy";
            img.onerror = function () {
                this.onerror = null;
                this.src = imgPrincipal.src;
            };
            contenedor.appendChild(img);
            imagenes.push(img);
        }
        const dot = document.createElement("span");
        dot.setAttribute("role", "button");
        dot.setAttribute("tabindex", "0");
        dot.setAttribute("aria-label", `Ver imagen ${idx + 1}`);
        if (idx === 0)
            dot.classList.add("activa");
        dot.addEventListener("click", (e) => {
            e.preventDefault();
            cambiarSlide(idx);
        });
        dot.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                cambiarSlide(idx);
            }
        });
        dotsBox.appendChild(dot);
    });
    contenedor.appendChild(dotsBox);
    const dots = dotsBox.querySelectorAll("span");
    let indice = 0;
    function cambiarSlide(nuevoIndice) {
        imagenes[indice].classList.remove("activa");
        dots[indice].classList.remove("activa");
        indice = nuevoIndice;
        imagenes[indice].classList.add("activa");
        dots[indice].classList.add("activa");
    }
    setTimeout(() => {
        setInterval(() => {
            cambiarSlide((indice + 1) % imagenes.length);
        }, 3800);
    }, cardIdx * 400);
}
function estimarMinutosRuta(ruta) {
    const txt = normalizarTexto(`${ruta.detalle || ""} ${ruta.nombre || ""}`);
    if (txt.includes("dia completo"))
        return 480;
    const rango = txt.match(/(\d+)\s*-\s*(\d+)\s*hr/);
    if (rango) {
        return Math.round(((Number(rango[1]) + Number(rango[2])) / 2) * 60);
    }
    const hrsMin = txt.match(/(\d+)\s*hr[s]?\s*(\d+)\s*min/);
    if (hrsMin) {
        return Number(hrsMin[1]) * 60 + Number(hrsMin[2]);
    }
    const soloHrs = txt.match(/(\d+)\s*hr/);
    if (soloHrs) {
        return Number(soloHrs[1]) * 60;
    }
    return 90;
}
function formatearDuracionTotal(minutos) {
    const hrs = Math.floor(minutos / 60);
    const mins = minutos % 60;
    if (hrs === 0)
        return `${mins} min`;
    if (mins === 0)
        return `${hrs} hr${hrs > 1 ? "s" : ""}`;
    return `${hrs} hr${hrs > 1 ? "s" : ""} ${mins} min`;
}
function construirPanelItinerario(rutasFav, alVaciar) {
    const panel = document.createElement("section");
    panel.setAttribute("aria-label", "Planificador de itinerario favorito");
    panel.style.cssText = [
        "grid-column: 1 / -1",
        "background: #ffffff",
        "border: 1px solid #d8e2dc",
        "border-left: 5px solid #1b4332",
        "border-radius: 16px",
        "padding: 1.35rem 1.5rem",
        "margin-bottom: 0.5rem",
        "box-shadow: 0 4px 14px rgba(27, 67, 50, 0.06)",
        "color: #1b4332"
    ].join(";");
    const totalMin = rutasFav.reduce((acc, r) => acc + estimarMinutosRuta(r), 0);
    const categoriasUnicas = Array.from(new Set(rutasFav.map((r) => r.categoria)));
    const ordenSugerido = rutasFav
        .map((r, i) => `${i + 1}. ${r.nombre}`)
        .join("  \u2192  ");
    const icoHoja = "\u{1F33F}";
    const icoPin = "\u{1F4CD}";
    const icoReloj = "\u{23F1}";
    const icoTag = "\u{1F3F7}";
    const icoMovil = "\u{1F4F2}";
    const icoNota = "\u{1F4CB}";
    const icoOk = "\u2705";
    const textoWhatsapp = [
        `*Mi Itinerario en EcoRuta Temuco*`,
        `${rutasFav.length} parada${rutasFav.length > 1 ? "s" : ""} | Tiempo estimado: ${formatearDuracionTotal(totalMin)}`,
        "",
        ...rutasFav.map((r, idx) => `${idx + 1}. *${r.nombre}* (${r.categoria}) - ${r.ubicacion}`),
        "",
        "Planificado en: https://camilqqq.github.io/Nexus-Ecoruta/"
    ].join("\n");
    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(textoWhatsapp)}`;
    panel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap; margin-bottom:0.85rem;">
      <div>
        <span style="display:inline-block; background:#e8f5e9; color:#1b4332; font-size:0.75rem; font-weight:700; padding:0.22rem 0.7rem; border-radius:999px; letter-spacing:0.03em; margin-bottom:0.35rem;">
          PLANIFICADOR DE RECORRIDO
        </span>
        <h3 style="margin:0; font-size:1.22rem; color:#1b4332;">Tu Itinerario EcoRuta (${rutasFav.length} ${rutasFav.length === 1 ? "parada" : "paradas"})</h3>
      </div>
      <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
        <span style="background:#f4f7f5; border:1px solid #d8e2dc; padding:0.4rem 0.85rem; border-radius:10px; font-size:0.88rem; font-weight:600; color:#1b4332;">
          ${icoReloj} ~${formatearDuracionTotal(totalMin)}
        </span>
        <span style="background:#f4f7f5; border:1px solid #d8e2dc; padding:0.4rem 0.85rem; border-radius:10px; font-size:0.88rem; font-weight:600; color:#1b4332;">
          ${icoTag} ${categoriasUnicas.join(" + ")}
        </span>
      </div>
    </div>

    <p style="margin:0 0 1rem 0; font-size:0.93rem; color:#2d3748; background:#f8faf9; padding:0.75rem 0.95rem; border-radius:10px; border:1px solid #e2e8f0; line-height:1.5;">
      <strong>Ruta sugerida:</strong> ${ordenSugerido}
    </p>

    <div style="display:flex; gap:0.65rem; flex-wrap:wrap; align-items:center;">
      <a
        href="${waShareUrl}"
        target="_blank"
        rel="noopener"
        style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.62rem 1.15rem; border-radius:10px; background:#1b4332; color:#ffffff; text-decoration:none; font-weight:700; font-size:0.9rem;"
      >
        ${icoMovil} Compartir itinerario por WhatsApp
      </a>
      <button
        type="button"
        id="btn-copiar-itinerario"
        style="padding:0.62rem 1rem; border-radius:10px; border:1px solid #cbd5e0; background:#ffffff; color:#1f2937; font-weight:600; font-size:0.88rem; cursor:pointer;"
      >
        ${icoNota} Copiar resumen
      </button>
      <button
        type="button"
        id="btn-limpiar-itinerario"
        style="padding:0.62rem 0.95rem; border-radius:10px; border:1px solid #e2e8f0; background:#f8fafc; color:#4a5568; font-weight:600; font-size:0.85rem; cursor:pointer; margin-left:auto;"
      >
        Limpiar lista
      </button>
    </div>
  `;
    const btnCopiar = panel.querySelector("#btn-copiar-itinerario");
    if (btnCopiar && navigator.clipboard) {
        btnCopiar.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(textoWhatsapp.replace(/\*/g, ""));
                btnCopiar.textContent = `${icoOk} Itinerario copiado`;
                setTimeout(() => {
                    btnCopiar.textContent = `${icoNota} Copiar resumen`;
                }, 2200);
            }
            catch { }
        });
    }
    const btnLimpiar = panel.querySelector("#btn-limpiar-itinerario");
    if (btnLimpiar) {
        btnLimpiar.addEventListener("click", () => {
            localStorage.setItem(RUTAS_STORAGE_FAV, JSON.stringify([]));
            alVaciar();
        });
    }
    return panel;
}
function renderizarCatalogo(rutas, alCambiarFavorito) {
    const contenedorLista = document.querySelector(".list");
    const contador = document.getElementById("contador-resultados");
    if (!contenedorLista)
        return;
    contenedorLista.innerHTML = "";
    if (contador) {
        contador.textContent = `${rutas.length} resultado${rutas.length === 1 ? "" : "s"}`;
    }
    if (rutas.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.className = "mensaje-vacio";
        mensaje.textContent =
            categoriaSeleccionada === "Favoritas"
                ? "Aún no tienes rutas o actividades guardadas en Favoritos."
                : "No se encontraron actividades con esos criterios.";
        contenedorLista.appendChild(mensaje);
        return;
    }
    if (categoriaSeleccionada === "Favoritas") {
        const panelItinerario = construirPanelItinerario(rutas, () => {
            if (alCambiarFavorito)
                alCambiarFavorito();
        });
        contenedorLista.appendChild(panelItinerario);
    }
    const favoritosActuales = rutasObtenerFav();
    rutas.forEach((ruta, index) => {
        const esFavorito = favoritosActuales.includes(ruta.id);
        const article = document.createElement("article");
        article.className = "activity";
        article.setAttribute("data-categoria", ruta.categoria);
        article.setAttribute("data-dificultad", ruta.dificultad);
        const imagenesRuta = obtenerImagenesRuta(ruta);
        const imgSrc = imagenesRuta[0];
        const empTag = ruta.emprendimiento_nombre ? ` • ${ruta.emprendimiento_nombre}` : "";
        const actualizadoTxt = ruta.actualizado
            ? `Actualizado: ${ruta.actualizado}`
            : `Dificultad: ${ruta.dificultad}`;
        const fichaHref = `paginas/Actividad.html?id=${ruta.id}`;
        const waHref = ruta.whatsapp_url ||
            `https://wa.me/${ruta.whatsapp || "56912345678"}?text=${encodeURIComponent(`Hola, vengo desde EcoRuta Temuco y me interesa consultar por "${ruta.nombre}".`)}`;
        article.innerHTML = `
      <div class="image">
        <img
          src="${imgSrc}"
          alt="${ruta.alt || ruta.nombre}"
          width="400"
          height="250"
          ${index < 3 ? 'fetchpriority="high"' : 'loading="lazy"'}
          onerror="this.onerror=null;this.src='assets/imagenes/Sendero/sendero.jpg';"
        />
      </div>
      <div class="info">
        <div class="activity-header">
          <div>
            <h3>${ruta.nombre}</h3>
            <p>${ruta.categoria} • ${ruta.ubicacion}${empTag}</p>
          </div>
          <small>${actualizadoTxt}</small>
        </div>
        <p>${ruta.detalle}</p>
        <div class="buttons">
          <a href="${fichaHref}" class="primary" aria-label="Ver ficha detallada de ${ruta.nombre}">Ver ficha</a>
          <a href="${waHref}" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp sobre ${ruta.nombre}">Contactar</a>
          <button
            type="button"
            class="btn-favorito ${esFavorito ? "activo" : ""}"
            data-id="${ruta.id}"
            aria-pressed="${esFavorito}"
            aria-label="${esFavorito ? "Quitar de favoritos" : "Guardar en favoritos"}: ${ruta.nombre}"
            style="padding: 0.5rem 0.85rem; border-radius: 8px; border: 1px solid ${esFavorito ? "#e53e3e" : "#cbd5e0"}; background: ${esFavorito ? "#fff5f5" : "#fff"}; color: ${esFavorito ? "#c53030" : "#2d3748"}; font-weight: 600; cursor: pointer;"
          >
            ${esFavorito ? "❤ Guardado" : "🤍 Favorito"}
          </button>
        </div>
      </div>
    `;
        contenedorLista.appendChild(article);
        const btnFav = article.querySelector(".btn-favorito");
        if (btnFav) {
            btnFav.addEventListener("click", () => {
                rutasAlternarFav(ruta.id);
                if (alCambiarFavorito)
                    alCambiarFavorito();
            });
        }
        const boxImg = article.querySelector(".image");
        if (boxImg) {
            iniciarCarruselTarjeta(boxImg, imagenesRuta, index);
        }
    });
}
document.addEventListener("DOMContentLoaded", async () => {
    const botones = document.querySelectorAll(".filters button");
    const buscador = document.querySelector(".search input");
    const contenedorLista = document.querySelector(".list");
    const contador = document.getElementById("contador-resultados");
    const busquedaGuardada = sessionStorage.getItem(STORAGE_FILTRO_BUSQ) || "";
    if (buscador && busquedaGuardada) {
        buscador.value = busquedaGuardada;
    }
    botones.forEach((boton) => {
        const cat = boton.getAttribute("data-categoria") || "Todas";
        const esActiva = cat === categoriaSeleccionada;
        boton.classList.toggle("active", esActiva);
        boton.setAttribute("aria-pressed", String(esActiva));
    });
    const actualizarVista = () => {
        const texto = buscador ? buscador.value : "";
        sessionStorage.setItem(STORAGE_FILTRO_CAT, categoriaSeleccionada);
        sessionStorage.setItem(STORAGE_FILTRO_BUSQ, texto);
        const filtradas = filtrarRutas(rutasCargadas, categoriaSeleccionada, texto);
        renderizarCatalogo(filtradas, actualizarVista);
    };
    const iniciarCargaRutas = async () => {
        mostrarEstadoCarga(contenedorLista, contador);
        const resultado = await obtenerRutasDesdeAPI();
        if (!resultado.ok) {
            mostrarEstadoError(contenedorLista, contador, resultado.error || "Error inesperado al cargar datos.", iniciarCargaRutas);
            return;
        }
        rutasCargadas = resultado.datos;
        actualizarVista();
    };
    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            botones.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            boton.classList.add("active");
            boton.setAttribute("aria-pressed", "true");
            categoriaSeleccionada = boton.getAttribute("data-categoria") || "Todas";
            actualizarVista();
        });
    });
    if (buscador) {
        buscador.addEventListener("input", actualizarVista);
    }
    await iniciarCargaRutas();
});
