// Variables globales
let servicios = {};
let empleados = {};
let serviciosFiltrados = {};
let empleadaSeleccionada = "";
let fechaSeleccionada = new Date().toISOString().split("T")[0];

// Variables para elementos del DOM (se inicializan cuando el DOM está listo)
let selectEmpleada;
let inputFecha;
let btnAgregarServicio;
let btnFiltrar;
let formServicio;
let selectEmpleadaModal;
let inputFechaServicio;
let inputTipoServicio;
let inputCostoServicio;
let inputPorcentajeGanancia;
let listaServicios;
let resumenDia;
let totalServicios;
let montoTotal;
let gananciaTotal;
let historialEmpleadas;
let gananciaCalculada;

// Inicializar elementos del DOM cuando la página carga
function inicializarDOM() {
  selectEmpleada = document.getElementById("selectEmpleada");
  inputFecha = document.getElementById("inputFecha");
  btnAgregarServicio = document.getElementById("btnAgregarServicio");
  btnFiltrar = document.getElementById("btnFiltrar");
  formServicio = document.getElementById("formServicio");
  selectEmpleadaModal = document.getElementById("empleada");
  inputFechaServicio = document.getElementById("fechaServicio");
  inputTipoServicio = document.getElementById("tipoServicio");
  inputCostoServicio = document.getElementById("costoServicio");
  inputPorcentajeGanancia = document.getElementById("porcentajeGanancia");
  listaServicios = document.getElementById("listaServicios");
  resumenDia = document.getElementById("resumenDia");
  totalServicios = document.getElementById("totalServicios");
  montoTotal = document.getElementById("montoTotal");
  gananciaTotal = document.getElementById("gananciaTotal");
  historialEmpleadas = document.getElementById("historialEmpleadas");
  gananciaCalculada = document.getElementById("gananciaCalculada");

  // Establecer fecha actual por defecto
  if (inputFecha) inputFecha.valueAsDate = new Date();
  if (inputFechaServicio) inputFechaServicio.valueAsDate = new Date();
}

// Configurar Event Listeners
function configurarEventListeners() {
  if (btnAgregarServicio) {
    btnAgregarServicio.addEventListener("click", () => {
      formServicio.reset();
      inputFechaServicio.valueAsDate = new Date();
      abrirModal("modalServicio");
    });
  }

  if (btnFiltrar) {
    btnFiltrar.addEventListener("click", () => {
      empleadaSeleccionada = selectEmpleada.value;
      fechaSeleccionada = inputFecha.value;
      aplicarFiltros();
    });
  }

  // Calcular ganancia en tiempo real
  if (formServicio) {
    formServicio.addEventListener("input", (e) => {
      if (
        e.target.id === "costoServicio" ||
        e.target.id === "porcentajeGanancia"
      ) {
        calcularGanancia();
      }
    });
  }

  if (formServicio) {
    formServicio.addEventListener("submit", async (e) => {
      e.preventDefault();
      registrarServicio();
    });
  }

  // Configurar modal
  configurarModalClickOutside("modalServicio");
}

function calcularGanancia() {
  if (!inputCostoServicio || !inputPorcentajeGanancia || !gananciaCalculada)
    return;

  const costo = parseFloat(inputCostoServicio.value) || 0;
  const porcentaje = parseFloat(inputPorcentajeGanancia.value) || 0;
  const ganancia = (costo * porcentaje) / 100;
  gananciaCalculada.textContent = `$${ganancia.toFixed(2)}`;
}

async function registrarServicio() {
  const nuevoServicio = {
    empleada: selectEmpleadaModal.value,
    fechaServicio: inputFechaServicio.value,
    tipoServicio: inputTipoServicio.value,
    costoServicio: parseFloat(inputCostoServicio.value),
    porcentajeGanancia: parseFloat(inputPorcentajeGanancia.value),
    ganancia:
      (parseFloat(inputCostoServicio.value) *
        parseFloat(inputPorcentajeGanancia.value)) /
      100,
    fechaRegistro: new Date().toISOString(),
  };

  try {
    await window.dbServicios.push(nuevoServicio);
    cerrarModal("modalServicio");
    mostrarNotificacion("Servicio registrado exitosamente", "success");
  } catch (error) {
    mostrarNotificacion("Error al registrar servicio", "error");
    console.error(error);
  }
}

// Actualizar selectores de empleadas
function actualizarSelectEmpleadas() {
  const empleadasArray = Object.values(empleados);

  // Limpiar opciones anteriores (excepto la primera)
  while (selectEmpleada.options.length > 1) {
    selectEmpleada.remove(1);
  }
  while (selectEmpleadaModal.options.length > 1) {
    selectEmpleadaModal.remove(1);
  }

  empleadasArray.forEach((emp) => {
    const option1 = document.createElement("option");
    option1.value = emp.nombre;
    option1.textContent = emp.nombre;
    selectEmpleada.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = emp.nombre;
    option2.textContent = emp.nombre;
    selectEmpleadaModal.appendChild(option2);
  });
}

// Aplicar filtros
function aplicarFiltros() {
  serviciosFiltrados = {};

  Object.keys(servicios).forEach((id) => {
    const srv = servicios[id];
    const cumpleEmpleada =
      !empleadaSeleccionada || srv.empleada === empleadaSeleccionada;
    const cumpleFecha =
      !fechaSeleccionada || srv.fechaServicio === fechaSeleccionada;

    if (cumpleEmpleada && cumpleFecha) {
      serviciosFiltrados[id] = srv;
    }
  });

  if (empleadaSeleccionada && fechaSeleccionada) {
    resumenDia.style.display = "grid";
  } else {
    resumenDia.style.display = "none";
  }

  renderizarTabla();
  actualizarResumen();
}

// Renderizar tabla
function renderizarTabla() {
  if (Object.keys(serviciosFiltrados).length === 0) {
    listaServicios.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 2rem;">
                    <i class="fas fa-inbox" style="font-size: 2rem; opacity: 0.5; margin-bottom: 1rem;"></i>
                    <p>No hay servicios que coincidan con el filtro</p>
                </td>
            </tr>
        `;
    return;
  }

  listaServicios.innerHTML = Object.keys(serviciosFiltrados)
    .map((id) => {
      const srv = serviciosFiltrados[id];
      return `
            <tr>
                <td>${formatearFecha(srv.fechaServicio)}</td>
                <td class="font-semibold">${srv.empleada}</td>
                <td>${srv.tipoServicio}</td>
                <td>$${parseFloat(srv.costoServicio).toFixed(2)}</td>
                <td>${parseFloat(srv.porcentajeGanancia).toFixed(2)}%</td>
                <td style="color: #f59e0b; font-weight: 600">$${parseFloat(srv.ganancia).toFixed(2)}</td>
                <td>
                    <button onclick="eliminarServicio('${id}')" class="btn-danger" style="padding: 0.4rem 0.8rem; font-size: 0.85rem">
                        <i class="fas fa-trash mr-1"></i>Eliminar
                    </button>
                </td>
            </tr>
        `;
    })
    .join("");
}

// Actualizar resumen
function actualizarResumen() {
  const serviciosArray = Object.values(serviciosFiltrados);

  const total = serviciosArray.length;
  const montoTotalServicios = serviciosArray.reduce(
    (sum, srv) => sum + parseFloat(srv.costoServicio),
    0,
  );
  const gananciaTotalServicios = serviciosArray.reduce(
    (sum, srv) => sum + parseFloat(srv.ganancia),
    0,
  );

  totalServicios.textContent = total;
  montoTotal.textContent = `$${montoTotalServicios.toFixed(2)}`;
  gananciaTotal.textContent = `$${gananciaTotalServicios.toFixed(2)}`;

  // Actualizar historial
  actualizarHistorial();
}

// Actualizar historial por empleada
function actualizarHistorial() {
  if (!empleadaSeleccionada || !fechaSeleccionada) {
    historialEmpleadas.innerHTML = `<p style="text-align: center; color: #888">Selecciona una empleada y fecha para ver el historial</p>`;
    return;
  }

  const serviciosEmpleada = Object.values(servicios).filter(
    (srv) => srv.empleada === empleadaSeleccionada,
  );

  if (serviciosEmpleada.length === 0) {
    historialEmpleadas.innerHTML = `<p style="text-align: center; color: #888">Esta empleada no tiene servicios registrados</p>`;
    return;
  }

  // Agrupar por fecha
  const serviciosPorFecha = {};
  serviciosEmpleada.forEach((srv) => {
    if (!serviciosPorFecha[srv.fechaServicio]) {
      serviciosPorFecha[srv.fechaServicio] = [];
    }
    serviciosPorFecha[srv.fechaServicio].push(srv);
  });

  let historialHTML = "";

  Object.keys(serviciosPorFecha)
    .sort()
    .reverse()
    .forEach((fecha) => {
      const serviciosDia = serviciosPorFecha[fecha];
      const totalServicios = serviciosDia.length;
      const totalGanancia = serviciosDia.reduce(
        (sum, srv) => sum + parseFloat(srv.ganancia),
        0,
      );
      const totalCosto = serviciosDia.reduce(
        (sum, srv) => sum + parseFloat(srv.costoServicio),
        0,
      );

      historialHTML += `
                <div class="card p-4" style="background: ${fecha === fechaSeleccionada ? "#f0f7ff" : "white"}">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem">
                        <h4 style="color: #667eea">${formatearFecha(fecha)}</h4>
                        <span class="badge badge-info" style="background: #667eea; color: white">${totalServicios} servicios</span>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1rem">
                        <div style="text-align: center">
                            <p style="color: #888; font-size: 0.9rem">Monto Total</p>
                            <h5 style="color: #10b981">$${totalCosto.toFixed(2)}</h5>
                        </div>
                        <div style="text-align: center">
                            <p style="color: #888; font-size: 0.9rem">Ganancia Total</p>
                            <h5 style="color: #f59e0b">$${totalGanancia.toFixed(2)}</h5>
                        </div>
                        <div style="text-align: center">
                            <p style="color: #888; font-size: 0.9rem">Promedio Ganancia</p>
                            <h5 style="color: #667eea">$${(totalGanancia / totalServicios).toFixed(2)}</h5>
                        </div>
                    </div>
                    <div style="border-top: 1px solid #e5e7eb; padding-top: 1rem">
                        ${serviciosDia
                          .map(
                            (srv) => `
                            <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0">
                                <span>${srv.tipoServicio}</span>
                                <span style="color: #f59e0b; font-weight: 600">$${parseFloat(srv.ganancia).toFixed(2)}</span>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
            `;
    });

  historialEmpleadas.innerHTML = historialHTML;
}

// Eliminar servicio
function eliminarServicio(id) {
  if (confirm("¿Estás seguro de que deseas eliminar este servicio?")) {
    window.dbServicios
      .child(id)
      .remove()
      .then(() =>
        mostrarNotificacion("Servicio eliminado exitosamente", "success"),
      )
      .catch(() => mostrarNotificacion("Error al eliminar", "error"));
  }
}

// Formatear fecha
function formatearFecha(fecha) {
  const opciones = { year: "numeric", month: "2-digit", day: "2-digit" };
  return new Date(fecha).toLocaleDateString("es-ES", opciones);
}

// Inicializar referencia a servicios en Firebase
// Esperar a que Firebase esté inicializado
function inicializarServicios() {
  if (!window.db) {
    setTimeout(inicializarServicios, 100);
    return;
  }

  window.dbServicios = window.db.ref("servicios");

  // Cargar empleados
  window.dbEmpleados.on("value", (snapshot) => {
    empleados = {};
    if (snapshot.exists()) {
      snapshot.forEach((child) => {
        empleados[child.key] = child.val();
      });
    }
    actualizarSelectEmpleadas();
  });

  // Cargar servicios en tiempo real
  window.dbServicios.on("value", (snapshot) => {
    servicios = {};
    if (snapshot.exists()) {
      snapshot.forEach((child) => {
        servicios[child.key] = { id: child.key, ...child.val() };
      });
    }
    serviciosFiltrados = { ...servicios };
    renderizarTabla();
    actualizarResumen();
  });

  console.log("✓ Servicios inicializados correctamente");
}

// Configurar modal
configurarModalClickOutside("modalServicio");

// Iniciar cuando la página carga
window.addEventListener("load", () => {
  inicializarDOM();
  configurarEventListeners();
  inicializarServicios();
});
console.log("✓ Página de servicios cargada");
