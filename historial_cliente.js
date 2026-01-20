// Obtener el nombre del cliente de la URL
const urlParams = new URLSearchParams(window.location.search);
const clienteNombre = urlParams.get("cliente");

// Elementos del DOM
const nombreClienteTitulo = document.getElementById("nombreClienteTitulo");
const listaHistorial = document.getElementById("listaHistorial");
const totalServiciosCliente = document.getElementById("totalServiciosCliente");
const totalGastadoCliente = document.getElementById("totalGastadoCliente");

// Inicializar
function inicializarHistorial() {
  // Esperar a que Firebase esté listo (common.js)
  if (!window.db) {
    setTimeout(inicializarHistorial, 100);
    return;
  }

  if (!clienteNombre) {
    nombreClienteTitulo.textContent = "Error: Cliente no especificado";
    listaHistorial.innerHTML = `<tr><td colspan="5" style="text-align:center">No se ha seleccionado un cliente. <a href="clientes.html">Volver</a></td></tr>`;
    return;
  }

  nombreClienteTitulo.textContent = clienteNombre;
  cargarServiciosCliente();
}

function cargarServiciosCliente() {
  window.dbServicios.on("value", (snapshot) => {
    const serviciosCliente = [];
    
    if (snapshot.exists()) {
      snapshot.forEach((child) => {
        const srv = child.val();
        // Filtramos por el nombre del cliente
        if (srv.cliente === clienteNombre) {
          serviciosCliente.push({ id: child.key, ...srv });
        }
      });
    }

    renderizarHistorial(serviciosCliente);
    calcularTotales(serviciosCliente);
  });
}

function renderizarHistorial(servicios) {
  if (servicios.length === 0) {
    listaHistorial.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 2rem;">
                    <i class="fas fa-inbox" style="font-size: 2rem; opacity: 0.5; margin-bottom: 1rem;"></i>
                    <p>Este cliente aún no tiene servicios registrados.</p>
                </td>
            </tr>
        `;
    return;
  }

  // Ordenar por fecha descendente (más reciente primero)
  servicios.sort((a, b) => new Date(b.fechaServicio) - new Date(a.fechaServicio));

  listaHistorial.innerHTML = servicios
    .map((srv) => {
      return `
            <tr>
                <td>${formatearFecha(srv.fechaServicio)}</td>
                <td class="font-semibold">${srv.tipoServicio}</td>
                <td>${srv.empleada}</td>
                <td style="color: #10b981; font-weight: 600">Bs.${parseFloat(srv.costoServicio).toFixed(2)}</td>
                <td style="color: #f59e0b">Bs.${parseFloat(srv.ganancia).toFixed(2)}</td>
            </tr>
        `;
    })
    .join("");
}

function calcularTotales(servicios) {
  const totalCantidad = servicios.length;
  const totalMonto = servicios.reduce((sum, srv) => sum + parseFloat(srv.costoServicio || 0), 0);

  totalServiciosCliente.textContent = totalCantidad;
  totalGastadoCliente.textContent = `Bs.${totalMonto.toFixed(2)}`;
}

function formatearFecha(fecha) {
  if (!fecha) return "";
  const [year, month, day] = fecha.split("-");
  return `${day}/${month}/${year}`;
}

// Iniciar cuando cargue la página
window.addEventListener("load", inicializarHistorial);