// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD04Rshct4LNMV1PBJRoPEwVupo5xie1Pc",
  authDomain: "appspa-cf14d.firebaseapp.com",
  projectId: "appspa-cf14d",
  storageBucket: "appspa-cf14d.firebasestorage.app",
  messagingSenderId: "828208343990",
  appId: "1:828208343990:web:2336177f5cc7595b0a6f17",
  databaseURL: "https://appspa-cf14d-default-rtdb.firebaseio.com",
};

// Inicializar Firebase
try {
  firebase.initializeApp(firebaseConfig);
  window.db = firebase.database();
  window.dbEmpleados = window.db.ref("empleados");
  window.dbClientes = window.db.ref("clientes");
  window.dbServicios = window.db.ref("servicios");
  window.dbTiposServicios = window.db.ref("tiposServicios");
  console.log("✓ Firebase inicializado correctamente");
} catch (error) {
  console.error("✗ Error al inicializar Firebase:", error);
  mostrarNotificacion("Error de conexión con Firebase", "error");
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = "success") {
  const notificacion = document.createElement("div");
  notificacion.className = `notification ${tipo}`;
  notificacion.innerHTML = `
        <i class="fas fa-${tipo === "success" ? "check-circle" : "exclamation-circle"} mr-2"></i>
        ${mensaje}
    `;
  document.body.appendChild(notificacion);
  setTimeout(() => notificacion.remove(), 3000);
}

// Funciones para manejar modales
function abrirModal(modalId) {
  document.getElementById(modalId).classList.add("active");
}

function cerrarModal(modalId) {
  document.getElementById(modalId).classList.remove("active");
}

// Cerrar modal al hacer clic fuera
function configurarModalClickOutside(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        cerrarModal(modalId);
      }
    });
  }
}
