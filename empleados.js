// Variables globales
let empleados = {};
let empleadosFiltrados = {};

// Elementos del DOM
const btnAbrirModal = document.getElementById("btnAbrirModal");
const modalEmpleado = document.getElementById("modalEmpleado");
const formEmpleado = document.getElementById("formEmpleado");
const inputBuscar = document.getElementById("inputBuscar");
const listaEmpleados = document.getElementById("listaEmpleados");

// Event Listeners
btnAbrirModal.addEventListener("click", () => {
  abrirModal("modalEmpleado");
  formEmpleado.reset();
});

formEmpleado.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoEmpleado = {
    nombre: document.getElementById("nombre").value,
    telefono: document.getElementById("telefono").value,
    cargo: document.getElementById("cargo").value,
    estado: document.getElementById("estado").value,
    fechaRegistro: new Date().toISOString(),
  };

  try {
    await window.dbEmpleados.push(nuevoEmpleado);
    cerrarModal("modalEmpleado");
    formEmpleado.reset();
    mostrarNotificacion("Empleado agregado exitosamente", "success");
  } catch (error) {
    mostrarNotificacion("Error al agregar empleado", "error");
    console.error(error);
  }
});

inputBuscar.addEventListener("input", (e) => {
  const término = e.target.value.toLowerCase();
  empleadosFiltrados = {};

  Object.keys(empleados).forEach((id) => {
    const emp = empleados[id];
    if (emp.nombre.toLowerCase().includes(término)) {
      empleadosFiltrados[id] = emp;
    }
  });

  renderizarTabla();
});

// Cargar empleados en tiempo real
window.dbEmpleados.on("value", (snapshot) => {
  empleados = {};
  if (snapshot.exists()) {
    snapshot.forEach((child) => {
      empleados[child.key] = child.val();
    });
  }
  empleadosFiltrados = { ...empleados };
  renderizarTabla();
});

// Renderizar tabla
function renderizarTabla() {
  if (Object.keys(empleadosFiltrados).length === 0) {
    listaEmpleados.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 2rem;">
                    <i class="fas fa-inbox" style="font-size: 2rem; opacity: 0.5; margin-bottom: 1rem;"></i>
                    <p>No hay empleados que coincidan con tu búsqueda</p>
                </td>
            </tr>
        `;
    return;
  }

  listaEmpleados.innerHTML = Object.keys(empleadosFiltrados)
    .map((id) => {
      const emp = empleadosFiltrados[id];
      const badge =
        emp.estado === "Activo"
          ? '<span class="badge badge-success">Activo</span>'
          : '<span class="badge badge-warning">Inactivo</span>';

      return `
            <tr>
                <td class="font-semibold">${emp.nombre}</td>
                <td>${emp.telefono}</td>
                <td>${emp.cargo}</td>
                <td>${badge}</td>
                <td>
                    <button onclick="eliminarEmpleado('${id}')" class="btn-danger">
                        <i class="fas fa-trash mr-1"></i>Eliminar
                    </button>
                </td>
            </tr>
        `;
    })
    .join("");
}

// Eliminar empleado
function eliminarEmpleado(id) {
  if (confirm("¿Estás seguro de que deseas eliminar este empleado?")) {
    window.dbEmpleados
      .child(id)
      .remove()
      .then(() =>
        mostrarNotificacion("Empleado eliminado exitosamente", "success"),
      )
      .catch(() => mostrarNotificacion("Error al eliminar", "error"));
  }
}

// Configurar modal
configurarModalClickOutside("modalEmpleado");

// Inicializar
console.log("✓ Página de empleados cargada");
