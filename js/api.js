const DESTINOS_CLIMA = {
  temuco: {
    nombre: "Temuco",
    subtitulo: "Parque Ñielol / Isla Cautín",
    lat: -38.7359,
    lon: -72.5904,
    fallback: {
      temp: 22,
      estado: "Despejado",
      icono: "☀️",
      sensacion: 22,
      humedad: 57,
      viento: 10,
      recomendacion: "Ideal para senderismo y miradores. Usa bloqueador solar.",
      dias: [
        { dia: "Jue 3", icono: "☀️", max: 31, min: 11 },
        { dia: "Vie 4", icono: "☁️", max: 29, min: 15 },
        { dia: "Sáb 5", icono: "⛈️", max: 22, min: 14 }
      ]
    }
  },
  pucon: {
    nombre: "Pucón",
    subtitulo: "Volcán Villarrica / Huerquehue",
    lat: -39.2822,
    lon: -71.9543,
    fallback: {
      temp: 20,
      estado: "Parcialmente nublado",
      icono: "⛅",
      sensacion: 19,
      humedad: 62,
      viento: 14,
      recomendacion: "Lleva cortavientos para senderos en altura.",
      dias: [
        { dia: "Jue 3", icono: "☀️", max: 27, min: 10 },
        { dia: "Vie 4", icono: "⛅", max: 24, min: 12 },
        { dia: "Sáb 5", icono: "🌧️", max: 18, min: 11 }
      ]
    }
  },
  melipeuco: {
    nombre: "Melipeuco",
    subtitulo: "Parque Nacional Conguillío",
    lat: -38.8542,
    lon: -71.6936,
    fallback: {
      temp: 19,
      estado: "Despejado",
      icono: "☀️",
      sensacion: 18,
      humedad: 54,
      viento: 12,
      recomendacion: "Excelente visibilidad hacia el volcán Llaima.",
      dias: [
        { dia: "Jue 3", icono: "☀️", max: 26, min: 8 },
        { dia: "Vie 4", icono: "⛅", max: 23, min: 10 },
        { dia: "Sáb 5", icono: "🌧️", max: 17, min: 9 }
      ]
    }
  },
  curacautin: {
    nombre: "Curacautín",
    subtitulo: "Reserva Malalcahuello / Tolhuaca",
    lat: -38.4369,
    lon: -71.8875,
    fallback: {
      temp: 21,
      estado: "Despejado",
      icono: "☀️",
      sensacion: 20,
      humedad: 52,
      viento: 11,
      recomendacion: "Condiciones óptimas para caminata entre araucarias.",
      dias: [
        { dia: "Jue 3", icono: "☀️", max: 28, min: 9 },
        { dia: "Vie 4", icono: "☁️", max: 25, min: 12 },
        { dia: "Sáb 5", icono: "⛈️", max: 19, min: 11 }
      ]
    }
  }
};

// Caché instantánea en memoria (arranca prellenada para 0 ms de espera)
const cacheClima = {};
Object.keys(DESTINOS_CLIMA).forEach((clave) => {
  cacheClima[clave] = {
    ...DESTINOS_CLIMA[clave],
    ...DESTINOS_CLIMA[clave].fallback
  };
});

let ciudadActiva = "temuco";

// Función que pinta el DOM de inmediato sin async/await ni spinners
function renderizarClimaInstantaneo(clave) {
  ciudadActiva = clave;
  const datos = cacheClima[clave];
  if (!datos) return;

  // Actualiza botones activos sin esperar red
  document.querySelectorAll("[data-ciudad]").forEach((btn) => {
    const activo = btn.getAttribute("data-ciudad") === clave;
    btn.classList.toggle("activo", activo);
    btn.setAttribute("aria-pressed", String(activo));
  });

  // Pinta los textos directamente (ajusta los IDs/selectores a los de tu HTML)
  const elNombre = document.getElementById("clima-ciudad");
  const elSub = document.getElementById("clima-subtitulo");
  const elTemp = document.getElementById("clima-temp");
  const elEstado = document.getElementById("clima-estado");
  const elDetalles = document.getElementById("clima-detalles");
  const elReco = document.getElementById("clima-recomendacion");

  if (elNombre) elNombre.textContent = datos.nombre;
  if (elSub) elSub.textContent = datos.subtitulo;
  if (elTemp) elTemp.innerHTML = `${datos.icono} <strong>${datos.temp}°C</strong>`;
  if (elEstado) elEstado.textContent = datos.estado;
  if (elDetalles) {
    elDetalles.textContent = `Sensación ${datos.sensacion}°C · 💧 ${datos.humedad}% · 💨 ${datos.viento} km/h`;
  }
  if (elReco) elReco.textContent = datos.recomendacion;
}

// Precarga silenciosa en segundo plano de las 4 ciudades desde Open-Meteo
async function precargarTodosLosClimas() {
  const claves = Object.keys(DESTINOS_CLIMA);
  await Promise.allSettled(
    claves.map(async (clave) => {
      const dest = DESTINOS_CLIMA[clave];
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${dest.lat}&longitude=${dest.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America%2FSantiago&forecast_days=3`;
      const res = await fetch(url);
      if (!res.ok) return;
      const json = await res.json();

      cacheClima[clave] = {
        ...cacheClima[clave],
        temp: Math.round(json.current.temperature_2m),
        sensacion: Math.round(json.current.apparent_temperature),
        humedad: Math.round(json.current.relative_humidity_2m),
        viento: Math.round(json.current.wind_speed_10m)
      };

      // Si el usuario está mirando esa ciudad justo cuando llega el dato real, se actualiza suave
      if (ciudadActiva === clave) {
        renderizarClimaInstantaneo(clave);
      }
    })
  );
}

// Al cargar la página: pinta al instante y actualiza en segundo plano
document.addEventListener("DOMContentLoaded", () => {
  renderizarClimaInstantaneo("temuco");

  document.querySelectorAll("[data-ciudad]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const clave = btn.getAttribute("data-ciudad");
      renderizarClimaInstantaneo(clave); // 0 ms de espera visual
    });
  });

  // Precarga las 4 ciudades juntas en paralelo sin bloquear el inicio
  setTimeout(precargarTodosLosClimas, 600);
});
