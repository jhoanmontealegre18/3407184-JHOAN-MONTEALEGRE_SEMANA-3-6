"use strict";

// ============================================
// SECCIÓN 1: Constantes y datos del dominio
// ============================================

const DOMAIN_NAME = "Biblioteca Juan Rey";
const VALUE_LABEL = "Páginas";
const MULTA_DIARIA = 1500; 

// ============================================
// SECCIÓN 1: Const..
// ============================================
const libros = [
  { id: 1, titulo: "Cien Años de Soledad", categoria: "Literatura", paginas: 496, disponible: true },
  { id: 2, titulo: "JavaScript: The Good Parts", categoria: "Tecnología", paginas: 176, disponible: false },
  { id: 3, titulo: "Clean Code", categoria: "Tecnología", paginas: 464, disponible: true },
  { id: 4, titulo: "El Principito", categoria: "Infantil", paginas: 96, disponible: true },
  { id: 5, titulo: "Breve Historia del Tiempo", categoria: "Ciencia", paginas: 256, disponible: false }
];

// ============================================
// SECCIÓN 2: Funciones de formato y lógica
// ============================================

const formatItem = (libro) => 
  `${libro.titulo.padEnd(25)} | Cat: ${libro.categoria.padEnd(12)} | ${libro.paginas} págs.`;

const calculateValue = (diasRetraso, valorMulta = MULTA_DIARIA) => diasRetraso * valorMulta;

// Simplificado: retorna directamente el valor booleano
const isValid = (libro) => libro.disponible;

const formatWithDefault = (valor, etiqueta = VALUE_LABEL, unidad = "") => {
  // CORRECCIÓN: Se añadieron comillas invertidas en las dos partes del operador ternario
  return unidad ? `${etiqueta}: ${valor} ${unidad}` : `${etiqueta}: ${valor}`;
};

// Formateador de moneda para un toque profesional
const formatCurrency = (valor) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(valor);

// ============================================
// SECCIÓN 6: Reporte optimizado
// ============================================

// CORRECCIÓN: Se envolvieron los template strings con comillas invertidas (`...`)
console.log(`\n${"═".repeat(60)}`);
console.log(`      SISTEMA DE GESTIÓN — ${DOMAIN_NAME.toUpperCase()}`);
console.log(`${"═".repeat(60)}`);

if (libros.length === 0) {
  console.log("\n⚠️  No hay libros registrados en el inventario.");
} else {
  console.log("\n📋 INVENTARIO ACTUAL:");
  libros.forEach((libro, i) => {
    const statusIcon = isValid(libro) ? "✅" : "❌";
    console.log(`  ${i + 1}. ${formatItem(libro)} ${statusIcon}`);
  });

  // --- Validación de Disponibilidad usando filter ---
  const disponiblesCount = libros.filter(isValid).length;
  // CORRECCIÓN: Se añadieron comillas invertidas
  console.log(`\n📊 Disponibilidad: ${disponiblesCount} libros listos para préstamo.`);

  // --- Ejemplo de Cálculo de Multas ---
  console.log("\n💰 SIMULADOR DE MULTAS (Si se retrasan 3 días):");
  const diasSimulados = 3;
  const multaEjemplo = calculateValue(diasSimulados);
  console.log(`   El costo por ${diasSimulados} días de mora sería: ${formatCurrency(multaEjemplo)}`);

  // --- Resumen usando reduce ---
  const totalPaginas = libros.reduce((acc, libro) => acc + libro.paginas, 0);
  
  console.log("\n📝 RESUMEN DE PAPELERÍA:");
  console.log(`   ${formatWithDefault(totalPaginas, "Total de páginas en colección", "págs.")}`);
}

// CORRECCIÓN: Se añadieron comillas invertidas
console.log(`\n${"═".repeat(60)}\n`);