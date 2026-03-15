📋 Tu Dominio Asignado
Dominio: [sistemaa de gestion para bibliotecas publicas]

⚠️ POLÍTICA ANTICOPIA: Cada aprendiz tiene un dominio único. Tu código debe reflejar tu dominio específico. Una implementación copiada o no adaptada resulta en calificación de cero.

🎯 Objetivo
Construir un generador de mensajes en consola para tu dominio asignado, usando todos los métodos de string aprendidos esta semana y template literals para construir la salida.

✅ Requisitos Funcionales
Tu script debe:

Declarar datos de tu dominio como strings con const

Nombre de la entidad principal (con espacios y mayúsculas/minúsculas mixtas)
Categoría o tipo
Descripción o mensaje largo
Un identificador o código
Usar al menos 5 métodos de string diferentes:

toUpperCase() o toLowerCase()
trim()
includes(), startsWith() o endsWith()
slice() o split()
replace() o replaceAll() o repeat()
Construir la salida con template literals — sin concatenación con +

Generar dos tipos de mensajes:

Una ficha / tarjeta multilínea con los datos del dominio
Un mensaje corto (tipo notificación o alerta) de una línea
Mostrar al menos una validación usando includes, startsWith o endsWith

💡 Ejemplo de referencia (Planetario — dominio no asignable)
=============================================
  PLANETARIO MUNICIPAL — FICHA DE EXHIBICIÓN
=============================================
Exhibición:  SISTEMA SOLAR EN 3D
Categoría:   Astronomía — nivel básico
Código:      EXH-001
Descripción: Exhibición inmersiva con proyección...
Disponible:  Sí

--- Validaciones ---
¿Código empieza con EXH?: true
¿Descripción contiene 'inmersiva'?: true

--- Mensaje de notificación ---
📢 Nueva exhibición disponible: Sistema Solar en 3D (EXH-001)
=============================================
🛠️ Archivos del Proyecto
3-proyecto/
├── README.md           ← estás aquí
├── starter/
│   └── script.js       ← tu punto de partida (completar los TODOs)
└── solution/
    └── script.js       ← referencia del instructor (no copiar)
🚀 Cómo ejecutar
node starter/script.js
📌 Entregables
script.js funcional, adaptado a tu dominio
Uso visible de al menos 5 métodos de string distintos
Toda la salida construida con template literals
Al menos una validación con includes, startsWith o endsWith
Código comentado en español explicando cada sección
📊 Criterios de Evaluación
Criterio	Puntos
El script funciona sin errores	20
Uso de al menos 5 métodos de string	25
Template literals (sin +)	20
Ficha multilínea + mensaje corto	15
Coherencia con el dominio asignado	10
Nomenclatura en inglés, comentarios en español	10
Total	100
⚠️ Penalizaciones: -5 pts por uso de var, -5 pts por concatenación con + donde corresponde template literal