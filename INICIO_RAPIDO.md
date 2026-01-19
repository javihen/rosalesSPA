# 🚀 INICIO RÁPIDO - 5 Minutos

## 📖 Leer Primero (30 segundos)

Este módulo permite a las empleadas registrar sus servicios diarios y ver cuánto ganaron automáticamente.

**Ejemplo:**

- María hace un masaje de $50 con 40% de ganancia → Gana $20
- María hace un facial de $60 con 40% de ganancia → Gana $24
- **Resumen del día: 2 servicios, $110 ingresos, $44 ganancia**

---

## 🎯 Paso 1: Acceder (30 segundos)

### Opción A: Desde Dashboard

1. Abre Dashboard
2. Busca la tarjeta "Registro de Servicios Diarios"
3. Haz clic

### Opción B: Acceso Directo

```
http://localhost/rosalesSPA/servicios.html
```

---

## 👥 Paso 2: Crear Empleadas (1 minuto)

**IMPORTANTE:** Primero necesitas tener empleadas registradas.

1. Ve a "Gestión de Empleados"
2. Haz clic en "Agregar Empleado"
3. Completa:
   - Nombre: María González
   - Teléfono: +56 9 1234 5678
   - Cargo: Terapeuta
   - Estado: Activo
4. Haz clic en "Guardar"
5. Repite con otras empleadas

---

## 📝 Paso 3: Registrar Primer Servicio (1 minuto)

1. Abre "Registro de Servicios Diarios"
2. Haz clic en "Registrar Servicio"
3. Completa el formulario:

```
┌─────────────────────────────┐
│ Empleada: María González    │
│ Fecha: 19/01/2026           │
│ Tipo: Masaje Relajante      │
│ Costo: 50                   │
│ %: 40                       │
│ Ganancia calculada: $20 ✓   │
└─────────────────────────────┘
```

4. Haz clic en "Guardar Servicio"
5. ¡Listo! ✓

---

## 📊 Paso 4: Ver Resumen (1 minuto)

1. Selecciona empleada: "María González"
2. Selecciona fecha: "Hoy"
3. Haz clic en "Filtrar"
4. Verás:
   - ✓ Servicios Realizados: 1
   - ✓ Monto Total: $50.00
   - ✓ Ganancia Total: $20.00

---

## 📈 Paso 5: Ver Historial (1 minuto)

Abajo verás el historial de María con:

- Fecha actual
- Total de servicios del día
- Monto total del día
- Ganancia total del día
- Lista de cada servicio con su ganancia

---

## 🎨 Interfaz en 5 Elementos

```
┌──────────────────────────────────────────┐
│ 1. Barra de Filtros                      │
│    Empleada: [Dropdown] | Fecha: [Date] │
│    [Registrar Servicio] [Filtrar]       │
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│ 2. Resumen del Día (después de filtrar)  │
│    Servicios: 3 | Monto: $140 | Gancia: $56
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│ 3. Tabla de Servicios                    │
│    Fecha | Empleada | Servicio | Ganancia
│    19/01 | María    | Masaje   | $20
│    19/01 | María    | Facial   | $24
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│ 4. Historial por Fecha                   │
│    📅 19 de Enero: 3 servicios = $56     │
│    📅 18 de Enero: 2 servicios = $44     │
└──────────────────────────────────────────┘

┌──────────────────────────────────────────┐
│ 5. Modal de Registro                     │
│    (se abre al clic en Registrar)        │
└──────────────────────────────────────────┘
```

---

## 💡 Consejos Rápidos

### ✓ Registra Servicios al Instante

No es necesario esperar al final del día. Registra cada servicio conforme se realiza.

### ✓ Usa Porcentajes Consistentes

Si todas las empleadas ganan 40%, úsalo siempre. Facilita auditoría.

### ✓ Verifica Fórmula

Ganancia = (Costo × Porcentaje) / 100

Ej: ($50 × 40) / 100 = $20 ✓

### ✓ Los Datos se Guardan Automáticamente

No necesitas "guardar todo". Firebase lo hace automáticamente.

---

## ❓ Preguntas Comunes

**P: ¿Dónde se guardan los datos?**
R: En Firebase (nube). Persisten incluso después de cerrar.

**P: ¿Puedo editar un servicio?**
R: Actualmente no. Pero puedes eliminarlo y registrarlo nuevamente.

**P: ¿Funciona en móvil?**
R: Sí, 100% responsive.

**P: ¿Necesito internet?**
R: Sí, para sincronizar con Firebase.

**P: ¿Cuántos servicios puedo registrar?**
R: Sin límite. Firebase es escalable.

---

## 🐛 Si Algo Falla

### "No aparecen empleadas"

→ Ve a Gestión de Empleados
→ Verifica que hay empleadas
→ Recarga la página (F5)

### "No se guarda el servicio"

→ Verifica conexión internet
→ Abre consola (F12)
→ Intenta nuevamente

### "No aparece la ganancia"

→ Asegúrate de llenar Costo y %
→ No uses símbolos ($, %)
→ Usa solo números

### "La página se ve rara"

→ Recarga (F5)
→ Cierra navegador y abre nuevamente
→ Prueba en modo incógnito

---

## 📚 Documentación Disponible

Si necesitas más detalles, consulta:

- **README_RAPIDO.md** - Resumen ejecutivo
- **GUIA_SERVICIOS_DIARIOS.md** - Guía completa
- **SERVICIOS_README.md** - Referencia técnica
- **DATOS_PRUEBA.md** - Datos para probar
- **CHECKLIST_INSTALACION.md** - Validación

---

## ✅ Resumen en 10 Segundos

1. ✓ Abre servicios.html
2. ✓ Tienes empleadas creadas
3. ✓ Haz clic "Registrar Servicio"
4. ✓ Llena: empleada, fecha, tipo, costo, %
5. ✓ Guardas
6. ✓ Filtras
7. ✓ ¡Ves el resumen!

---

## 🎉 ¡Listo!

Ya sabes lo básico. Ahora:

1. **Prueba**: Registra un servicio
2. **Experimenta**: Prueba los filtros
3. **Consulta**: Ve el historial
4. **Aprende**: Lee la documentación si necesitas más

**¡Que disfrutes! 🚀**

---

**Última actualización**: 19 de Enero de 2026  
**Versión**: 1.0  
**Tiempo de lectura**: 5 minutos
