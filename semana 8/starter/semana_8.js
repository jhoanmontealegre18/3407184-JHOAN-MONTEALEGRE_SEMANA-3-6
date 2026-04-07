"use strict";

// ---- CONFIGURA TU DOMINIO ----
const DOMAIN_NAME = "Biblioteca Juan Rey";
const VALUE_LABEL = "libros";

// ============================================
// 1. ARRAY INICIAL — Inventario de Libros
// ============================================

const items = [
  { id: 101, name: "Cien Años de Soledad", paginas: 496, available: true, autor: "Gabriel García Márquez", editorial: "Sudamericana" },
  { id: 102, name: "JavaScript: The Good Parts", paginas: 176, available: false, autor: "Douglas Crockford", editorial: "O'Reilly" },
  { id: 103, name: "Clean Code", paginas: 464, available: true, autor: "Robert C. Martin", editorial: "Prentice Hall" },
  { id: 104, name: "El Principito", paginas: 96, available: true, autor: "Antoine de Saint-Exupéry", editorial: "Reynal & Hitchcock" },
  { id: 105, name: "La Iliada", paginas: 500, available: false, autor: "Homero", editorial: "Gredos" }
];

// ============================================
// 2. FUNCIONES DE GESTIÓN (Optimizadas)
// ============================================

const addItem = (newItem) => {
  items.push(newItem);
  // CORRECCIÓN: Comillas invertidas añadidas
  console.log(`✅ Agregado al final: ${newItem.name}`);
};

const removeLastItem = () => {
  const removed = items.pop();
  // CORRECCIÓN: Comillas invertidas añadidas
  console.log(`🗑️  Eliminado último: ${removed?.name || "No hay más items"}`);
  return removed;
};

const addPriorityItem = (priorityItem) => {
  items.unshift(priorityItem);
  // CORRECCIÓN: Comillas invertidas añadidas
  console.log(`⭐ Prioridad agregada: ${priorityItem.name}`);
};

const removeByIndex = (index) => {
  // Validación de seguridad para ADSO
  if (index < 0 || index >= items.length) {
    // CORRECCIÓN: Comillas invertidas añadidas
    console.log(`⚠️  Error: El índice ${index} no es válido.`);
    return;
  }
  const [removed] = items.splice(index, 1); // Desestructuración del array que devuelve splice
  // CORRECCIÓN: Comillas invertidas añadidas
  console.log(`✂️  Eliminado en posición ${index}: ${removed.name}`);
};

const getActiveItems = () => items.filter(libro => libro.available);

const findByName = (name) => {
  return items.find(libro => libro.name.toLowerCase() === name.toLowerCase());
};

// Desestructuración para limpieza visual
const formatItem = ({ id, name, autor, available }) => {
  const status = available ? "✅ [Disponible]" : "❌ [Prestado]";
  // CORRECCIÓN: Comillas invertidas añadidas
  return `[ID: ${id}] ${name.padEnd(25)} | Autor: ${autor.padEnd(20)} | ${status}`;
};

// ============================================
// 3. REPORTE
// ============================================

// CORRECCIONES: Comillas invertidas añadidas en los bloques de la cabecera
console.log(`\n${"=".repeat(65)}`);
console.log(`📦 GESTIÓN DE ${DOMAIN_NAME.toUpperCase()}`);
console.log(`${"=".repeat(65)}\n`);

// Tip: console.table es excelente para sustentar proyectos
console.log("📊 Vista rápida del inventario:");
console.table(items, ["id", "name", "available", "autor"]);

console.log("\n--- Operaciones de mutación ---\n");

addItem({ id: 106, name: "Don Quijote", paginas: 860, available: true, autor: "Miguel de Cervantes", editorial: "Castalia" });
addPriorityItem({ id: 100, name: "Crónica de una muerte", paginas: 150, available: true, autor: "G. García Márquez", editorial: "Oveja Negra" });
removeByIndex(3);
removeLastItem();

console.log("\n--- Inventario después de mutaciones ---\n");
items.forEach((item) => console.log(`  ${formatItem(item)}`));

console.log("\n--- Búsqueda y filtrado ---\n");

const busqueda = "Clean Code";
const encontrado = findByName(busqueda);
// CORRECCIÓN: Comillas invertidas separadas correctamente en la evaluación ternaria
console.log(`🔍 Buscando "${busqueda}":`, encontrado ? `Encontrado (Autor: ${encontrado.autor})` : "No se encuentra.");

const disponiblesCount = getActiveItems().length;
// CORRECCIÓN: Comillas invertidas añadidas
console.log(`📚 Libros disponibles para préstamo: ${disponiblesCount}`);

console.log("\n--- Transformación con Map ---\n");

const nombresSolo = items.map(libro => libro.name);
console.log("📝 Lista de títulos:", nombresSolo.join(" | "));

// Transformación numérica segura con Optional Chaining
const lecturaEstimada = items.map(({ name, paginas }) => ({
  titulo: name,
  minutos: paginas * 2
}));

if (lecturaEstimada.length > 0) {
    // CORRECCIÓN: Comillas invertidas añadidas
    console.log(`⏱️  Estimado de lectura: ${lecturaEstimada[0].titulo} -> ${lecturaEstimada[0].minutos} min.`);
}

console.log("\n--- Resumen Final ---");
// CORRECCIÓN: Comillas invertidas añadidas
console.log(`Total: ${items.length} ${VALUE_LABEL} | Disponibles: ${disponiblesCount} | Prestados: ${items.length - disponiblesCount}`);

// CORRECCIONES: Comillas invertidas añadidas en los bloques del pie de página
console.log(`\n${"=".repeat(65)}`);
console.log("✅ Reporte completado para ADSO 2026- sistema de gestion para las bibliotecas publicas");
console.log(`${"=".repeat(65)}\n`);