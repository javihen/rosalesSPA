# Rosales SPA - Sistema de Gestión

## 📋 Descripción General

Aplicación web MVC para la gestión integral de un spa, con módulos para empleados, clientes, servicios ofrecidos y **nuevo: registro de servicios diarios realizados por empleadas**.

---

## ✨ Características Principales

### 1. **Gestión de Empleados**

- Registrar, editar y eliminar empleados
- Estado del empleado (Activo/Inactivo)
- Búsqueda en tiempo real

### 2. **Gestión de Clientes**

- Registrar clientes del spa
- Asociar servicios de interés
- Historial de clientes

### 3. **Gestión de Servicios Disponibles**

- Crear servicios disponibles (Masaje, Facial, etc.)
- Establecer precio y duración
- Buscar y eliminar servicios

### 4. **🆕 Registro de Servicios Diarios (NUEVO)**

- **Registrar servicios realizados** por cada empleada
- **Cálculo automático de ganancias** basado en:
  - Costo del servicio
  - Porcentaje de ganancia asignado
- **Visualización del día**:
  - Total de servicios realizados
  - Monto total de servicios
  - Ganancia total del día
- **Historial por empleada**:
  - Agrupar por fecha
  - Ver servicios realizados por día
  - Ganancias acumuladas

---

## 🚀 Cómo Usar el Módulo de Servicios Diarios

### Acceso

1. Desde el **Dashboard Principal**, haz clic en "Registro de Servicios Diarios"
2. O accede directamente a `servicios.html`

### Registrar un Servicio

1. **Haz clic en "Registrar Servicio"**
2. Completa los campos:
   - **Empleada**: Selecciona el nombre de la empleada
   - **Fecha del Servicio**: Fecha en que se realizó el trabajo
   - **Tipo de Servicio**: Nombre del servicio (ej: Masaje, Facial, Pedicura)
   - **Costo del Servicio**: Precio del servicio ($)
   - **Porcentaje de Ganancia**: % que gana la empleada (ej: 40% para ganancia de $20 en servicio de $50)
3. **Observa** la ganancia calculada automáticamente
4. Haz clic en **"Guardar Servicio"**

### Filtrar Servicios

1. Selecciona una **Empleada** en el dropdown
2. Selecciona una **Fecha**
3. Haz clic en **"Filtrar"**
4. El sistema mostrará:
   - ✅ Solo servicios de esa empleada en esa fecha
   - 📊 Resumen del día (total servicios, monto, ganancia)
   - 📈 Historial de servicios por fecha

### Visualizar Historial

- El **Historial de Servicios** muestra:
  - Fechas con servicios (más recientes primero)
  - Total de servicios por día
  - Monto total de servicios ese día
  - Ganancia total ese día
  - Promedio de ganancia por servicio
  - Listado detallado de cada servicio y su ganancia

---

## 💾 Datos Almacenados

### Estructura de un Servicio Registrado

```javascript
{
  empleada: "Nombre de la empleada",
  fechaServicio: "2026-01-19",
  tipoServicio: "Masaje Relajante",
  costoServicio: 50.00,
  porcentajeGanancia: 40,
  ganancia: 20.00,
  fechaRegistro: "2026-01-19T14:30:00Z"
}
```

---

## 📊 Ejemplos de Uso

### Ejemplo 1: Empleada realiza 3 servicios en un día

| Servicio  | Costo    | % Ganancia | Ganancia |
| --------- | -------- | ---------- | -------- |
| Masaje    | $50      | 40%        | $20      |
| Facial    | $60      | 40%        | $24      |
| Pedicura  | $30      | 40%        | $12      |
| **TOTAL** | **$140** | -          | **$56**  |

**Resumen del Día:**

- ✅ Servicios: 3
- 💰 Monto: $140.00
- 💵 Ganancia: $56.00

### Ejemplo 2: Diferentes porcentajes de ganancia

Si algunos servicios tienen porcentajes diferentes:

| Servicio       | Costo    | % Ganancia | Ganancia |
| -------------- | -------- | ---------- | -------- |
| Masaje Premium | $80      | 35%        | $28      |
| Masaje Regular | $50      | 40%        | $20      |
| **TOTAL**      | **$130** | -          | **$48**  |

---

## 🔐 Seguridad y Almacenamiento

- Todos los datos se guardan en **Firebase Realtime Database**
- Los datos persisten incluso después de cerrar la aplicación
- Acceso en tiempo real a los cambios

---

## 🛠️ Requisitos Técnicos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a Internet
- Firebase configurado (ver `common.js`)

---

## 📱 Características por Dispositivo

- ✅ **Desktop**: Experiencia completa con tabla detallada
- ✅ **Tablet**: Optimizado para pantallas medianas
- ✅ **Mobile**: Interfaz adaptada (tabla responsiva)

---

## 🎨 Interfaz

### Colores Utilizados

- **Primario**: #667eea (Azul)
- **Éxito**: #10b981 (Verde)
- **Advertencia**: #f59e0b (Naranja)
- **Peligro**: #e74c3c (Rojo)

### Componentes

- Modal de registro
- Tabla interactiva
- Resumen de estadísticas
- Historial colapsable
- Notificaciones en tiempo real

---

## 🔄 Flujo de la Aplicación

```
Dashboard Principal
    ↓
Registro de Servicios Diarios
    ├─ Registrar nuevo servicio
    ├─ Ver servicios filtrados
    ├─ Ver resumen del día
    └─ Consultar historial
```

---

## ❓ Preguntas Frecuentes

**P: ¿Cómo cambio el porcentaje de ganancia de una empleada?**
R: Cada servicio tiene su propio porcentaje. Cuando registras el servicio, especificas el % para ese servicio particular.

**P: ¿Puedo editar un servicio ya registrado?**
R: Actualmente, puedes eliminarlo y volver a registrarlo. En futuras versiones se agregará opción de editar.

**P: ¿Los datos se guardan automáticamente?**
R: Sí, al hacer clic en "Guardar Servicio", los datos se guardan inmediatamente en Firebase.

**P: ¿Puedo ver historial de otros días?**
R: Sí, el historial muestra todos los servicios de la empleada seleccionada, agrupados por fecha.

---

## 📄 Archivos del Módulo

- `servicios.html` - Interfaz de usuario
- `servicios.js` - Lógica y controles
- `common.js` - Configuración compartida y Firebase
- `styles.css` - Estilos

---

## 🚀 Próximas Mejoras

- [ ] Edición de servicios registrados
- [ ] Exportar reportes a PDF/Excel
- [ ] Gráficas de ganancias por período
- [ ] Recordatorios automáticos
- [ ] Integración con WhatsApp para notificaciones

---

**Versión**: 1.0  
**Última actualización**: 19 de Enero de 2026
