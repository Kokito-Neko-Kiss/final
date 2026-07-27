// Base de datos completa de legislación dominicana para LexMemory
const leyesDominicanas = [
    // --- DERECHO CONSTITUCIONAL ---
    { materia: "Constitucional", articulo: "Constitución - Art. 1", resumen: "Estado Unitario, Social y Democrático de Derecho.", plazo: "Permanente" },
    { materia: "Constitucional", articulo: "Constitución - Art. 6", resumen: "La supremacía de la Constitución sobre todas las normas jurídicas.", plazo: "Inmediato" },
    { materia: "Constitucional", articulo: "Constitución - Art. 37", resumen: "Derecho a la vida. Inviolable desde la concepción hasta la muerte.", plazo: "Permanente" },
    { materia: "Constitucional", articulo: "Constitución - Art. 40", resumen: "Derecho a la libertad y seguridad personal.", plazo: "Garantía de Hábeas Corpus" },

    // --- DERECHO CIVIL ---
    { materia: "Civil", articulo: "Código Civil - Art. 1", resumen: "De la publicación, efectos y aplicación de las leyes en general.", plazo: "1 día después de su publicación" },
    { materia: "Civil", articulo: "Código Civil - Art. 1134", resumen: "Las convenciones legalmente formadas tienen fuerza de ley para quienes las hacen.", plazo: "Contractual" },
    { materia: "Civil", articulo: "Código Civil - Art. 1382", resumen: "Obligación de reparar el daño causado por culpa propia.", plazo: "Prescripción: 2 años" },
    { materia: "Civil", articulo: "Código Civil - Art. 2279", resumen: "En materia de muebles, la posesión vale título.", plazo: "Inmediato" },

    // --- DERECHO PENAL ---
    { materia: "Penal", articulo: "Código Penal - Art. 295", resumen: "Definición del homicidio voluntario.", plazo: "Sujeto a proceso penal" },
    { materia: "Penal", articulo: "Código Penal - Art. 304", resumen: "Pasan a ser castigados con trabajos públicos los culpables de homicidio con premeditación.", plazo: "Sujeto a proceso penal" },
    { materia: "Penal", articulo: "Código Penal - Art. 379", resumen: "El que con fraude sustrae una cosa que no le pertenece es reo de robo.", plazo: "Sujeto a proceso penal" },

    // --- DERECHO LABORAL ---
    { materia: "Laboral", articulo: "Código de Trabajo - Art. 1", resumen: "Objeto del Código de Trabajo: regular las relaciones entre trabajadores y empleadores.", plazo: "Permanente" },
    { materia: "Laboral", articulo: "Código de Trabajo - Art. 75", resumen: "Del desahucio y la forma de poner término al contrato por voluntad unilateral.", plazo: "Preaviso: 7 a 28 días" },
    { materia: "Laboral", articulo: "Código de Trabajo - Art. 88", resumen: "Causas de despido justificado por parte del empleador.", plazo: "Plazo de caducidad: 15 días" },

    // --- DERECHO COMERCIAL Y SOCIETARIO ---
    { materia: "Comercial", articulo: "Ley 479-08 - Art. 1", resumen: "De las sociedades comerciales y empresas individuales de responsabilidad limitada.", plazo: "Renovable anualmente" },
    { materia: "Comercial", articulo: "Ley 358-05", resumen: "Ley General de Protección de los Derechos al Consumidor o Usuario.", plazo: "Reclamación: 30 días" }
];

const cardsContainer = document.querySelector("#cardsContainer");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let categoriaActual = "todos";

function renderizarLeyes(datos) {
    cardsContainer.innerHTML = "";

    if (datos.length === 0) {
        cardsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #666;">No se encontraron disposiciones legales con esos criterios.</p>`;
        return;
    }

    datos.forEach(ley => {
        cardsContainer.innerHTML += `
            <div class="law-card">
                <span class="law-tag">${ley.materia}</span>
                <h3>${ley.articulo}</h3>
                <p>${ley.resumen}</p>
                <div class="law-plazo"><strong>Plazo / Nota:</strong> ${ley.plazo}</div>
            </div>
        `;
    });
}

function aplicarFiltros() {
    const texto = searchInput.value.toLowerCase();

    const filtradas = leyesDominicanas.filter(ley => {
        const coincideCategoria = categoriaActual === "todos" || ley.materia.toLowerCase() === categoriaActual.toLowerCase();
        const coincideTexto = ley.materia.toLowerCase().includes(texto) ||
                              ley.articulo.toLowerCase().includes(texto) ||
                              ley.resumen.toLowerCase().includes(texto) ||
                              ley.plazo.toLowerCase().includes(texto);
        return coincideCategoria && coincideTexto;
    });

    renderizarLeyes(filtradas);
}

searchInput.addEventListener("input", aplicarFiltros);

filterButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        filterButtons.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        
        categoriaActual = e.target.getAttribute("data-materia");
        aplicarFiltros();
    });
});

document.addEventListener("DOMContentLoaded", () => {
    renderizarLeyes(leyesDominicanas);
});