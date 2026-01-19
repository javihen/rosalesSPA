# 📊 Guía Completa - Módulo de Servicios Diarios

## 🎯 Objetivo

Permitir que las empleadas del SPA registren los servicios que realizan día a día, y que el sistema calcule automáticamente:

- ✅ Cuántos servicios realizó
- 💰 Cuánto dinero ingresó por los servicios
- 💵 Cuánto ganó (basado en porcentaje)
- 📈 Historial completo de ingresos y ganancias

---

## 📍 Ubicación del Módulo

### Acceso desde Dashboard

```
Index (Dashboard)
    ↓
"Registro de Servicios Diarios" (Nueva Tarjeta)
    ↓
servicios.html
```

### URL Directa

```
http://localhost/rosalesSPA/servicios.html
```

---

## 🎨 Interfaz Principal

### 1️⃣ Barra de Filtros

```
┌─────────────────────────────────────┐
│ Empleada: [Dropdown ▼]              │
│ Fecha: [19/01/2026 📅]              │
│ [Registrar Servicio] [Filtrar]      │
└─────────────────────────────────────┘
```

### 2️⃣ Resumen del Día (Aparece después de filtrar)

```
┌─────────────────────────────────────┐
│ Servicios Realizados: 3             │
│ Monto Total: $140.00                │
│ Ganancia Total: $56.00              │
└─────────────────────────────────────┘
```

### 3️⃣ Tabla de Servicios Registrados

```
┌─────────────────────────────────────────────────────────┐
│ Fecha | Empleada | Servicio | Costo | % | Ganancia     │
├─────────────────────────────────────────────────────────┤
│ 19/01 | María    | Masaje   | $50   |40%| $20 [Eliminar]
│ 19/01 | María    | Facial   | $60   |40%| $24 [Eliminar]
│ 19/01 | María    | Pedicura | $30   |40%| $12 [Eliminar]
└─────────────────────────────────────────────────────────┘
```

### 4️⃣ Historial de Servicios por Empleada

```
┌─────────────────────────────────────┐
│ 📅 19 de Enero                      │
│                                     │
│ Servicios: 3                        │
│ Monto Total: $140.00                │
│ Ganancia Total: $56.00              │
│ Promedio/Servicio: $18.67           │
│                                     │
│ • Masaje Relajante ........... $20  │
│ • Facial Revitalizante ....... $24  │
│ • Pedicura Deluxe ............ $12  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ 📅 18 de Enero                      │
│                                     │
│ Servicios: 2                        │
│ Monto Total: $110.00                │
│ Ganancia Total: $44.00              │
│ Promedio/Servicio: $22.00           │
│                                     │
│ • Masaje Premium ............. $28  │
│ • Facial Básico .............. $16  │
└─────────────────────────────────────┘
```

---

## 🔄 Flujo Paso a Paso

### PASO 1: Abrir el módulo

```
1. Desde Dashboard → "Registro de Servicios Diarios"
   O
   Ir directamente a servicios.html
```

### PASO 2: Registrar un Servicio

```
1. Haz clic en "Registrar Servicio"
2. Se abre un modal con los campos:

   📝 Empleada:
      └─ Selecciona el nombre (dropdown cargado con empleadas)

   📅 Fecha del Servicio:
      └─ Selecciona la fecha (por defecto, hoy)

   🛁 Tipo de Servicio:
      └─ Escribe el tipo: "Masaje", "Facial", "Pedicura", etc.

   💰 Costo del Servicio ($):
      └─ Ej: 50 (es el precio del servicio)

   📊 Porcentaje de Ganancia (%):
      └─ Ej: 40 (la empleada gana 40% del costo)
      └─ Se calcula automáticamente: $50 × 40% = $20

3. Haz clic en "Guardar Servicio"
4. Se muestra confirmación: "Servicio registrado exitosamente" ✓
```

### PASO 3: Filtrar Servicios

```
1. Selecciona una Empleada del dropdown
2. Selecciona una Fecha
3. Haz clic en "Filtrar"
4. Se mostrarán:
   - Solo servicios de esa empleada en ese día
   - Resumen del día (aparecerá arriba)
   - Historial agrupado por fecha
```

### PASO 4: Ver Detalles

```
La tabla mostrará todos los servicios filtrados con:
- Fecha
- Nombre de empleada
- Tipo de servicio
- Costo del servicio
- Porcentaje de ganancia
- Ganancia calculada
- Botón para eliminar
```

### PASO 5: Consultar Historial

```
Al filtrar, verás automáticamente el historial de esa empleada:
- Agrupado por fecha (más reciente primero)
- Resumen por día
- Detalle de cada servicio
```

---

## 📈 Cálculos Automáticos

### Fórmula de Ganancia

```
GANANCIA = (COSTO DEL SERVICIO × PORCENTAJE) / 100

Ejemplo:
- Servicio: Masaje
- Costo: $50
- Porcentaje: 40%
- Ganancia: ($50 × 40) / 100 = $20
```

### Resumen del Día

```
TOTAL SERVICIOS = Cantidad de servicios registrados
MONTO TOTAL = Suma de todos los costos
GANANCIA TOTAL = Suma de todas las ganancias

Ejemplo con 3 servicios:
Servicio 1: Masaje    $50  × 40% = $20
Servicio 2: Facial    $60  × 40% = $24
Servicio 3: Pedicura  $30  × 40% = $12
─────────────────────────────
TOTAL:      $140           = $56
```

---

## 🔐 Datos que se Guardan

Cada servicio registrado contiene:

```javascript
{
  empleada: "María González",           // Nombre de la empleada
  fechaServicio: "2026-01-19",         // Fecha del servicio
  tipoServicio: "Masaje Relajante",    // Tipo de servicio
  costoServicio: 50.00,                // Costo del servicio ($)
  porcentajeGanancia: 40,              // Porcentaje de ganancia (%)
  ganancia: 20.00,                     // Ganancia calculada ($)
  fechaRegistro: "2026-01-19T14:30:00Z" // Fecha/hora de registro
}
```

---

## 🎯 Casos de Uso Comunes

### Caso 1: María trabajó todo el día

```
Mañana (10:00 AM):
- Masaje Relajante: $50 × 40% = $20

Mediodía (1:00 PM):
- Facial Revitalizante: $60 × 40% = $24

Tarde (4:00 PM):
- Pedicura Deluxe: $30 × 40% = $12

RESUMEN DEL DÍA:
✓ Total Servicios: 3
💰 Monto Total: $140.00
💵 Ganancia Total: $56.00
```

### Caso 2: Diferentes porcentajes por servicio

```
Servicio Premium:
- Masaje Premium: $80 × 35% = $28

Servicio Regular:
- Masaje Regular: $50 × 40% = $20

TOTAL:
✓ Servicios: 2
💰 Monto: $130.00
💵 Ganancia: $48.00
```

### Caso 3: Consultar historial de una semana

```
1. Selecciona empleada: "María"
2. El historial muestra automáticamente:

Lunes 15/01:    3 servicios = $45 ganancia
Martes 16/01:   2 servicios = $38 ganancia
Miércoles 17/01: 4 servicios = $62 ganancia
Jueves 18/01:   3 servicios = $50 ganancia
Viernes 19/01:  5 servicios = $75 ganancia

TOTAL SEMANA: 17 servicios = $270 ganancia
```

---

## ⚙️ Características Especiales

### 🔄 Cálculo en Tiempo Real

Mientras escribes el costo y el porcentaje, la ganancia se calcula automáticamente:

```
Escribes Costo: 50 → Ganancia: ---
Escribes %: 40 → Ganancia: $20.00 ✓
```

### 🗑️ Eliminar Servicios

Si cometes un error:

1. Haz clic en "Eliminar" en la fila del servicio
2. Confirma la eliminación
3. Se elimina inmediatamente

### 📱 Responsive Design

- ✓ Funciona en Desktop
- ✓ Funciona en Tablet
- ✓ Funciona en Mobile
- ✓ La tabla se adapta al tamaño de pantalla

### 🔔 Notificaciones

- ✓ Servicio guardado exitosamente
- ✓ Servicio eliminado exitosamente
- ✓ Errores si algo falla

---

## 🚨 Validaciones

### Campos Obligatorios

```
⚠️ Empleada: Debes seleccionar una empleada
⚠️ Fecha: Debes seleccionar una fecha
⚠️ Tipo de Servicio: Debes escribir el tipo
⚠️ Costo: Debe ser un número > 0
⚠️ Porcentaje: Debe ser un número entre 0 y 100
```

### Restricciones

```
❌ No puedes registrar sin empleadas (debes crear empleadas primero)
❌ El porcentaje no puede ser mayor a 100%
❌ El costo debe ser positivo
```

---

## 💡 Consejos de Uso

### Recomendación 1: Registrar Diariamente

```
Registra los servicios al final del día para tener
el historial actualizado y preciso.
```

### Recomendación 2: Usar Porcentajes Consistentes

```
Si todas las empleadas ganan 40%, úsalo consistentemente.
Así es más fácil calcular después.
```

### Recomendación 3: Revisar el Historial Semanalmente

```
Selecciona cada empleada y revisa su historial
para hacer seguimiento de productividad.
```

### Recomendación 4: Identificar Servicios Populares

```
Revisa qué tipos de servicios se solicitan más
para optimizar el horario de empleadas.
```

---

## 🔗 Relación con Otros Módulos

```
FLUJO COMPLETO:

1. Crea Empleadas
   └─ Módulo: Gestión de Empleados
   └─ Guardadas en: Firebase

2. Crea Servicios Disponibles
   └─ Módulo: Gestión de Servicios
   └─ (Masaje, Facial, Pedicura, etc.)

3. Registra Servicios Diarios
   └─ Módulo: Registro de Servicios Diarios
   └─ Empleada: (de empleados)
   └─ Tipo: (de servicios disponibles)
   └─ Costo: Puede variar por día/cliente
   └─ Ganancia: Se calcula automáticamente

4. Consulta Historial
   └─ Ver ganancias por empleada
   └─ Ver productividad por fecha
   └─ Tomar decisiones de negocio
```

---

## 📞 Soporte y Troubleshooting

### Problema: No aparecen las empleadas

```
Solución:
1. Ve a Gestión de Empleados
2. Verifica que hay empleadas registradas
3. Vuelve a Servicios Diarios y recarga (F5)
```

### Problema: Los datos no se guardan

```
Solución:
1. Verifica conexión a Internet
2. Verifica que Firebase esté funcionando
3. Revisa la consola del navegador (F12)
4. Intenta nuevamente
```

### Problema: La ganancia no se calcula

```
Solución:
1. Asegúrate de llenar Costo y Porcentaje
2. Usa solo números (sin $, %)
3. El cálculo es automático mientras escribes
```

---

## 📊 Próximas Funcionalidades

- [ ] Editar servicios registrados
- [ ] Exportar a PDF/Excel
- [ ] Gráficas de ganancias
- [ ] Reportes por período
- [ ] Comparativa entre empleadas
- [ ] Predicciones de ganancia
- [ ] Integración con caja registradora
- [ ] Recordatorios automáticos

---

**¡Listo para usar! 🎉**

¿Preguntas? Consulta SERVICIOS_README.md para más detalles.
