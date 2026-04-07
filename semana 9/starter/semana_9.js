"use strict";

// ============================================
// CONFIGURACIÓN DEL DOMINIO
// ============================================
const DOMAIN_NAME = "Biblioteca Juan Rey";
const VALUE_LABEL = "libros";

// ============================================
// DATOS DEL CATÁLOGO (Base de datos simulada)
// ============================================
const items = [
  { id: 101, name: "Cien Años de Soledad", paginas: 496, available: true, autor: "Gabriel García Márquez" },
  { id: 102, name: "JavaScript: The Good Parts", paginas: 176, available: false, autor: "Douglas Crockford", edicion: "2da" },
  { id: 103, name: "Clean Code", paginas: 464, available: true, autor: "Robert C. Martin" },
  { id: 104, name: "El Principito", paginas: 96, available: true, autor: "Antoine de Saint-Exupéry", ilustrado: true },
  { id: 105, name: "La Iliada", paginas: 500, available: false, autor: "Homero" },
  { id: 106, name: "Eloquent JavaScript", paginas: 472, available: true, autor: "Marijn Haverbeke", online: "https://eloquentjavascript.net" }
];

// ============================================
// FUNCIONES DE INSPECCIÓN Y LÓGICA
// ============================================

const inspectItem = (item) => {
  // CORRECCIÓN: Se añadieron comillas invertidas
  console.log(`\n🔍 DETALLE TÉCNICO: ${item.name.toUpperCase()}`);
  Object.entries(item).forEach(([key, value]) => {
    console.log(`   ${key.padEnd(12)} : ${value}`);
  });
};

const calculateStats = (numericKey) => {
  const values = items.map(item => item[numericKey]);
  const total = values.reduce((acc, curr) => acc + curr, 0);
  const avg = total / values.length;
  const max = Math.max(...values);
  const min = Math.min(...values);

  // CORRECCIÓN: Se añadieron comillas invertidas
  console.log(`\n📊 ESTADÍSTICAS DE ${numericKey.toUpperCase()}:`);
  console.log(`   Total: ${total} | Promedio: ${avg.toFixed(1)} | Máx: ${max} | Mín: ${min}`);
};

const showWithOptionals = (item) => {
  const status = item.available ? "✅ Disponible" : "❌ Prestado";
  // CORRECCIÓN: Se añadieron comillas invertidas
  console.log(`\n→ ${item.name.padEnd(25)} | ${status}`);
  
  if (Object.hasOwn(item, "edicion")) console.log(`   🔸 Edición: ${item.edicion}`);
  if (Object.hasOwn(item, "ilustrado")) console.log(`   🔸 Nota: Libro ilustrado especial`);
  if (Object.hasOwn(item, "online")) console.log(`   🔸 Recurso: ${item.online}`);
};

const updateItem = (item, changes) => ({ ...item, ...changes });

const sortByPages = (ascending = true) => {
  return [...items].sort((a, b) => 
    ascending ? a.paginas - b.paginas : b.paginas - a.paginas
  );
};

// ============================================
// GENERACIÓN DE REPORTE
// ============================================

const buildReport = () => {
  console.log("\n" + "═".repeat(60));
  console.log(`       SISTEMA DE GESTIÓN — ${DOMAIN_NAME.toUpperCase()}`);
  console.log("═".repeat(60));

  // CORRECCIÓN: Se añadieron comillas invertidas
  console.log(`\nResumen de Inventario:`);
  console.log(`- Total de títulos: ${items.length}`);
  console.log(`- Libros en estante: ${items.filter(i => i.available).length}`);
  
  calculateStats("paginas");

  console.log("\n📋 TOP 3 LIBROS MÁS LARGOS:");
  sortByPages(false).slice(0, 3).forEach(({ name, paginas }) => {
    console.log(`   • ${paginas.toString().padEnd(4)} págs. | ${name}`);
  });

  console.log("\n" + "═".repeat(60));
};

// ============================================
// EJECUCIÓN PRINCIPAL
// ============================================

// CORRECCIÓN: Se añadieron comillas invertidas
console.log(`🚀 Iniciando sistema de la ${DOMAIN_NAME}...`);

// 1. Probamos inspección de un libro (Índice 5 es el Manual de SQL)
inspectItem(items[5]); 

// 2. Mostramos el listado
console.log("\n📖 ESTADO ACTUAL DEL CATÁLOGO:");
items.forEach(showWithOptionals);

// 3. Demostración de actualización inmutable
const libroOriginal = items[1]; 
const libroActualizado = updateItem(libroOriginal, { available: true, observacion: "Devuelto hoy" });

console.log("\n🔄 MOVIMIENTO DE INVENTARIO:");
console.log(`   Original:     ${libroOriginal.name} -> Disponible: ${libroOriginal.available}`);
console.log(`   Actualizado: ${libroActualizado.name} -> Disponible: ${libroActualizado.available} (${libroActualizado.observacion})`);

// 4. Reporte final
buildReport();