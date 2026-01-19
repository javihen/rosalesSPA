# Datos de Prueba para el Sistema

## 📝 Empleadas de Ejemplo

Para probar el módulo de Servicios Diarios, primero debes registrar empleadas. Aquí están los datos de ejemplo:

### Empleada 1

```
Nombre: María González
Teléfono: +56 9 1234 5678
Cargo: Terapeuta de Masaje
Estado: Activo
```

### Empleada 2

```
Nombre: Carmen Rodríguez
Teléfono: +56 9 2345 6789
Cargo: Esteticista
Estado: Activo
```

### Empleada 3

```
Nombre: Laura Martínez
Teléfono: +56 9 3456 7890
Cargo: Manicurista
Estado: Activo
```

---

## 🛁 Servicios Disponibles de Ejemplo

Estos son servicios estándar que puedes registrar en el módulo de Servicios Disponibles:

### 1. Masaje Relajante

- Descripción: Masaje corporal completo 60 min
- Precio: $50.00
- Duración: 60 minutos

### 2. Masaje Premium

- Descripción: Masaje con aceites aromáticos 90 min
- Precio: $80.00
- Duración: 90 minutos

### 3. Facial Revitalizante

- Descripción: Facial con tratamiento especial 45 min
- Precio: $60.00
- Duración: 45 minutos

### 4. Facial Básico

- Descripción: Limpieza facial 30 min
- Precio: $40.00
- Duración: 30 minutos

### 5. Pedicura Deluxe

- Descripción: Pedicura completa con diseño 45 min
- Precio: $30.00
- Duración: 45 minutos

### 6. Manicura + Pedicura

- Descripción: Combo de manicura y pedicura 60 min
- Precio: $50.00
- Duración: 60 minutos

---

## 💼 Servicios Realizados - Datos de Prueba

### Día 1: 19 de Enero (María González)

| Hora  | Servicio             | Costo | %   | Ganancia | Notas            |
| ----- | -------------------- | ----- | --- | -------- | ---------------- |
| 09:00 | Masaje Relajante     | $50   | 40% | $20      | Cliente Regla    |
| 11:00 | Facial Revitalizante | $60   | 40% | $24      | Cliente nuevo    |
| 14:00 | Pedicura Deluxe      | $30   | 40% | $12      | Servicio rápido  |
| 16:00 | Masaje Premium       | $80   | 35% | $28      | Servicio premium |

**RESUMEN DÍA 1:**

- Servicios: 4
- Monto: $220.00
- Ganancia: $84.00

---

### Día 2: 19 de Enero (Carmen Rodríguez)

| Hora  | Servicio             | Costo | %   | Ganancia | Notas         |
| ----- | -------------------- | ----- | --- | -------- | ------------- |
| 08:00 | Facial Básico        | $40   | 40% | $16      | Primer turno  |
| 10:30 | Manicura + Pedicura  | $50   | 40% | $20      | Cliente VIP   |
| 13:00 | Facial Revitalizante | $60   | 40% | $24      | Post-almuerzo |

**RESUMEN DÍA 2:**

- Servicios: 3
- Monto: $150.00
- Ganancia: $60.00

---

### Día 3: 19 de Enero (Laura Martínez)

| Hora  | Servicio            | Costo | %   | Ganancia | Notas         |
| ----- | ------------------- | ----- | --- | -------- | ------------- |
| 09:30 | Pedicura Deluxe     | $30   | 40% | $12      | Mañana        |
| 11:00 | Pedicura Deluxe     | $30   | 40% | $12      | Mañana        |
| 14:00 | Manicura + Pedicura | $50   | 40% | $20      | Tarde         |
| 15:30 | Pedicura Deluxe     | $30   | 40% | $12      | Tarde         |
| 17:00 | Pedicura Deluxe     | $30   | 40% | $12      | Final del día |

**RESUMEN DÍA 3:**

- Servicios: 5
- Monto: $170.00
- Ganancia: $68.00

---

## 📊 Estadísticas de Prueba

### Total del Día (19 de Enero)

```
┌────────────────────────────────────────────┐
│ Empleada        │ Servicios │ Ganancia   │
├────────────────────────────────────────────┤
│ María González  │ 4         │ $84.00     │
│ Carmen Rodríguez│ 3         │ $60.00     │
│ Laura Martínez  │ 5         │ $68.00     │
├────────────────────────────────────────────┤
│ TOTAL           │ 12        │ $212.00    │
└────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Prueba Recomendado

### Paso 1: Preparación

1. Abre el Dashboard
2. Ve a "Gestión de Empleados"
3. Agrega las 3 empleadas de ejemplo

### Paso 2: Configurar Servicios

1. Ve a "Gestión de Servicios"
2. Agrega los 6 servicios de ejemplo
3. (Opcional, no es requerido para Servicios Diarios)

### Paso 3: Registrar Servicios Diarios

1. Ve a "Registro de Servicios Diarios"
2. Haz clic en "Registrar Servicio"
3. Registra los servicios de prueba arriba
4. Observa los cálculos automáticos

### Paso 4: Filtrar y Verificar

1. Selecciona una empleada (ej: María González)
2. Selecciona la fecha (19/01/2026)
3. Haz clic en "Filtrar"
4. Verifica el resumen del día
5. Revisa el historial

---

## ✅ Checklist de Validación

- [ ] Las empleadas aparecen en el dropdown
- [ ] Se pueden registrar servicios sin errores
- [ ] La ganancia se calcula correctamente
- [ ] El resumen del día es correcto
- [ ] El historial agrupa por fecha
- [ ] Se pueden eliminar servicios
- [ ] Las notificaciones funcionan
- [ ] La aplicación persiste datos en Firebase

---

## 🎯 Casos de Prueba

### Test 1: Registrar Servicio Básico

```
✓ Empleada: María González
✓ Fecha: 19/01/2026
✓ Tipo: Masaje Relajante
✓ Costo: $50
✓ %: 40
✓ Ganancia calculada: $20 ✓
✓ Se guarda exitosamente ✓
```

### Test 2: Cálculo Automático

```
✓ Escribo Costo: 80
✓ Escribo %: 35
✓ Se calcula: $28 automáticamente ✓
```

### Test 3: Filtrado

```
✓ Selecciono María González
✓ Selecciono 19/01/2026
✓ Hago clic Filtrar
✓ Aparecen solo servicios de María ✓
✓ Resumen muestra datos correctos ✓
```

### Test 4: Historial

```
✓ Con María seleccionada
✓ Se muestra historial por fecha ✓
✓ Agrupa correctamente ✓
✓ Totales son correctos ✓
```

### Test 5: Eliminar

```
✓ Hago clic Eliminar en un servicio
✓ Confirmo eliminación
✓ El servicio desaparece ✓
✓ Totales se actualizan ✓
```

---

## 💾 Datos en Firebase

Los datos se guardan en la estructura:

```
database/
├── empleados/
│   └── [múltiples empleadas]
├── clientes/
│   └── [múltiples clientes]
├── servicios/ (NUEVO)
│   └── -MnXpQaB2Kj3LqRs/
│       ├── empleada: "María González"
│       ├── fechaServicio: "2026-01-19"
│       ├── tipoServicio: "Masaje Relajante"
│       ├── costoServicio: 50
│       ├── porcentajeGanancia: 40
│       ├── ganancia: 20
│       └── fechaRegistro: "2026-01-19T14:30:00Z"
```

---

## 📞 Debugging

### Ver Consola

1. Presiona F12
2. Ve a la pestaña Console
3. Busca mensajes de éxito/error

### Ejemplo de salida esperada:

```
✓ Firebase inicializado correctamente
✓ Página de servicios cargada
✓ Servicios inicializados correctamente
```

---

**¡Listo para probar! 🚀**
