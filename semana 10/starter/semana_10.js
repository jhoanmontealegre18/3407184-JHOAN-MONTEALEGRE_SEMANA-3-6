
"use strict";

// ============================================
// SECCIÓN 1: Configuración y Constantes
// ============================================
const DOMAIN_NAME = "BIBLIOTECA_JUAN_REY";
const VALUE_LABEL = "libros";
const MAX_ITEMS = 1_000; 

// IMPORTANTE: 'items' debe ser 'let' para poder reasignarlo al usar funciones inmutables
let items = [
  { id: 101, name: "Cien Años de Soledad", value: 496, active: true, category: "Literatura" },
  { id: 102, name: "JavaScript: The Good Parts", value: 176, active: false, category: "Tecnología", notes: "Requiere restauración" },
  { id: 103, name: "Clean Code", value: 464, active: true, category: "Tecnología" },
  { id: 104, name: "El Principito", value: 96, active: true, category: "Infantil", shelf: "A-1" },
  { id: 105, name: "La Iliada", value: 500, active: false, category: "Clásicos" },
  { id: 106, name: "Eloquent JavaScript", value: 472, active: true, category: "Tecnología", digital: true }
];

// ============================================
// SECCIÓN 3: Funciones CRUD
// ============================================

const addItem = (item) => {
  if (items.length < MAX_ITEMS) {
    items.push(item);
    // CORREGIDO: Faltaban backticks
    console.log(`✅ Registro exitoso: "${item.name}" añadido.`);
  } else {
    console.log("❌ Error: Capacidad máxima alcanzada.");
  }
};

const findById = (id) => items.find((item) => item.id === id);

const getActive = () => items.filter((item) => item.active);

// ============================================
// SECCIÓN 4: Funciones de Análisis (Inmutables)
// ============================================

const updateItemInArray = (id, changes) => {
  // Retorna un nuevo array (Patrón inmutable recomendado en ADSO)
  return items.map((item) => 
    item.id === id ? { ...item, ...changes } : item
  );
};

const calculateStats = (field) => {
  if (items.length === 0) return { min: 0, max: 0, avg: 0, total: 0 };
  
  const values = items.map(i => i[field]);
  const total = values.reduce((acc, val) => acc + val, 0);
  
  return {
    min: Math.min(...values),
    max: Math.max(...values),
    avg: total / items.length,
    total: total
  };
};

// ============================================
// SECCIÓN 5: Funciones de Display
// ============================================

const formatItem = (item) => {
  // CORREGIDO: Faltaban backticks en idStr y en el return final
  const idStr = `[ID: ${item.id}]`.padEnd(10);
  const nameStr = item.name.padEnd(25);
  const status = item.active ? "✅" : "❌";
  
  const infoExtra = item?.notes ?? (item?.digital ? "Contenido Digital" : "Sin notas");
  
  return `${status} ${idStr} | ${nameStr} | Pág: ${item.value.toString().padStart(4)} | Info: ${infoExtra}`;
};

const buildReport = () => {
  const stats = calculateStats("value");
  
  console.log("\n" + "═".repeat(75));
  console.log(`        REPORTE INTEGRAL - ${DOMAIN_NAME.replace(/_/g, " ")}`);
  console.log("═".repeat(75));

  console.log("\n📋 LISTADO ACTUALIZADO:");
  items.forEach((item) => console.log(formatItem(item)));

  console.log("\n📊 ESTADÍSTICAS DE VOLUMEN (Páginas):");
  console.log(`   - Total páginas: ${stats.total}`);
  console.log(`   - Promedio:      ${stats.avg.toFixed(2)}`);
  console.log(`   - Rango:          Min ${stats.min} / Max ${stats.max}`);

  console.log("\n🔍 INSPECCIÓN DE PROPIEDADES (Primer registro):");
  Object.entries(items[0]).forEach(([key, val]) => {
    console.log(`   ${key.padEnd(12)}: ${val}`);
  });

  console.log("\n" + "═".repeat(75));
  // CORREGIDO: Faltaban backticks
  console.log(`Total: ${items.length} | Activos: ${getActive().length} | Límite: ${MAX_ITEMS}`);
  console.log("═".repeat(75) + "\n");
};

// ============================================
// SECCIÓN 6: Ejecución Principal
// ============================================

// 1. Demostración de búsqueda (CORREGIDO: Faltaban backticks)
const buscado = findById(101);
console.log(`🔍 Buscando ID 101: ${buscado?.name ?? "No encontrado"}`);

// 2. Aplicar cambio inmutable (Requiere que 'items' sea 'let')
items = updateItemInArray(102, { active: true, notes: "Restauración completada" });
console.log(`🔄 Actualización inmutable aplicada al ID 102.`);

// 3. Añadir nuevo registro
addItem({ id: 107, name: "Don Quijote de la Mancha", value: 860, active: true, category: "Clásicos" });

// 4. Generar Reporte Final
buildReport();