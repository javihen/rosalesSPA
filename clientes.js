// Variables globales
let clientes = {};
let clientesFiltrados = {};

// Elementos del DOM
const btnAbrirModal = document.getElementById("btnAbrirModal");
const modalCliente = document.getElementById("modalCliente");
const formCliente = document.getElementById("formCliente");
const inputBuscar = document.getElementById("inputBuscar");
const listaClientes = document.getElementById("listaClientes");

// Event Listeners
btnAbrirModal.addEventListener("click", () => {
  abrirModal("modalCliente");
  formCliente.reset();
});

formCliente.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoCliente = {
    nombre: document.getElementById("nombre").value,
    telefono: document.getElementById("telefono").value,
    servicio: document.getElementById("servicio").value,
    fechaRegistro: new Date().toISOString(),
  };

  try {
    await window.dbClientes.push(nuevoCliente);
    cerrarModal("modalCliente");
    formCliente.reset();
    mostrarNotificacion("Cliente agregado exitosamente", "success");
  } catch (error) {
    mostrarNotificacion("Error al agregar cliente", "error");
    console.error(error);
  }
});

inputBuscar.addEventListener("input", (e) => {
  const término = e.target.value.toLowerCase();
  clientesFiltrados = {};

  Object.keys(clientes).forEach((id) => {
    const cli = clientes[id];
    if (cli.nombre.toLowerCase().includes(término)) {
      clientesFiltrados[id] = cli;
    }
  });

  renderizarTabla();
});

// Cargar clientes en tiempo real
window.dbClientes.on("value", (snapshot) => {
  clientes = {};
  if (snapshot.exists()) {
    snapshot.forEach((child) => {
      clientes[child.key] = child.val();
    });
  }
  clientesFiltrados = { ...clientes };
  renderizarTabla();
});

// Renderizar tabla
function renderizarTabla() {
  if (Object.keys(clientesFiltrados).length === 0) {
    listaClientes.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 2rem;">
                    <i class="fas fa-inbox" style="font-size: 2rem; opacity: 0.5; margin-bottom: 1rem;"></i>
                    <p>No hay clientes que coincidan con tu búsqueda</p>
                </td>
            </tr>
        `;
    return;
  }

  listaClientes.innerHTML = Object.keys(clientesFiltrados)
    .map((id) => {
      const cli = clientesFiltrados[id];
      const fecha = new Date(cli.fechaRegistro).toLocaleDateString("es-ES");

      return `
            <tr>
                <td class="font-semibold">${cli.nombre}</td>
                <td>
                    <span style="background: #e8f4f8; color: #2c7a99; padding: 0.3rem 0.6rem; border-radius: 4px;">
                        ${cli.telefono}
                    </span>
                </td>
                <td>${fecha}</td>
                <td>
                    <button onclick="verServicios('${cli.nombre}')" class="btn-secondary" style="margin-right: 5px; padding: 0.4rem 0.8rem; font-size: 0.85rem">
                        <i class="fas fa-eye mr-1"></i>Ver Servicios
                    </button>
                    <button onclick="eliminarCliente('${id}')" class="btn-danger">
                        <i class="fas fa-trash mr-1"></i>Eliminar
                    </button>
                </td>
            </tr>
        `;
    })
    .join("");
}

// Eliminar cliente
function eliminarCliente(id) {
  if (confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
    window.dbClientes
      .child(id)
      .remove()
      .then(() =>
        mostrarNotificacion("Cliente eliminado exitosamente", "success"),
      )
      .catch(() => mostrarNotificacion("Error al eliminar", "error"));
  }
}

function verServicios(nombre) {
  window.location.href = `historial_cliente.html?cliente=${encodeURIComponent(nombre)}`;
}

// Configurar modal
configurarModalClickOutside("modalCliente");

// Inicializar
console.log("✓ Página de clientes cargada");
