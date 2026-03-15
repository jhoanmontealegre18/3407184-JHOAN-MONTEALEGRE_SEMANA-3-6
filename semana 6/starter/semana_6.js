// ============================================
// SECCIÓN 1: Datos del dominio (Biblioteca Juan Rey)
// ============================================

const libros = [
  { name: "Cien Años de Soledad", category: "Literatura", value: 496 },
  { name: "JavaScript: The Good Parts", category: "Tecnología", value: 176 },
  { name: "Clean Code", category: "Tecnología", value: 464 },
  { name: "El Principito", category: "Infantil", value: 96 },
  { name: "Breve Historia del Tiempo", category: "Ciencia", value: 256 },
  { name: "Crónica de una muerte anunciada", category: "Literatura", value: 158 }
];

const categories = ["Literatura", "Tecnología", "Infantil", "Ciencia"];
const valueLabel = "Páginas";

// ============================================
// SECCIÓN 2: Listado completo con for...of
// ============================================
console.log("=== LISTADO COMPLETO - BIBLIOTECA JUAN REY ===");

let lineNumber = 0;
for (const libro of libros) {
  lineNumber++;
  console.log(`${lineNumber}. ${libro.name} — [${libro.category}] — ${valueLabel}: ${libro.value}`);
}

console.log("");

// ============================================
// SECCIÓN 3: Contadores por categoría
// ============================================
console.log("=== CONTEO POR CATEGORÍA ===");

for (const category of categories) {
  let count = 0;
  for (const libro of libros) {
    if (libro.category === category) {
      count++;
    }
  }
  console.log(`${category}: ${count} libro(s)`);
}

console.log("");

// ============================================
// SECCIÓN 4: Totales y promedio (acumulador)
// ============================================
console.log("=== ESTADÍSTICAS DEL CATÁLOGO ===");

let totalPaginas = 0;
for (const libro of libros) {
  totalPaginas += libro.value;
}

const averageValue = libros.length > 0 ? totalPaginas / libros.length : 0;

console.log(`Total acumulado de ${valueLabel}: ${totalPaginas}`);
console.log(`Promedio de ${valueLabel} por libro: ${averageValue.toFixed(1)}`);

console.log("");

// ============================================
// SECCIÓN 5: Máximo y mínimo
// ============================================
console.log("=== LIBRO MÁS LARGO Y MÁS CORTO ===");

let maxLibro = libros[0] ?? null;
let minLibro = libros[0] ?? null;

if (libros.length > 0) {
  for (const libro of libros) {
    if (libro.value > maxLibro.value) {
      maxLibro = libro;
    }
    if (libro.value < minLibro.value) {
      minLibro = libro;
    }
  }

  console.log(`Libro con más ${valueLabel}: ${maxLibro?.name} (${maxLibro?.value})`);
  console.log(`Libro con menos ${valueLabel}: ${minLibro?.name} (${minLibro?.value})`);
}

console.log("");

// ============================================
// SECCIÓN 6: Reporte numerado con for clásico
// ============================================
console.log("=== ANÁLISIS RESPECTO AL PROMEDIO ===");

for (let i = 0; i < libros.length; i++) {
  const libro = libros[i];
  const comparison = libro.value >= averageValue ? "POR ENCIMA" : "POR DEBAJO";

  console.log(`${i + 1}. ${libro.name} está ${comparison} del promedio.`);
}

console.log("");
console.log("=== FIN DEL REPORTE - ADSO 2026 ===");