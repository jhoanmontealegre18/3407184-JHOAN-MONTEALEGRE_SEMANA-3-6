// ============================================
// SECCIÓN 1: Datos del dominio (Biblioteca Juan Rey)
// ============================================

const DOMAIN_NAME = "Biblioteca Juan Rey";

// Entidad principal con espacios para probar trim()
const rawEntityName = "   Manual de JavaScript Moderno   ";
const entityCategory = "Tecnología y Software";
const entityCode = "BIB-2026-JUAN-REY";
const entityDescription = "Guía completa sobre desarrollo web y lógica de programación para estudiantes de ADSO.";
const mainValue = 15;
const isActive = true;

// ============================================
// SECCIÓN 2: Transformaciones de string
// ============================================

const entityName = rawEntityName.trim();
const entityNameUpper = entityName.toUpperCase();
const entityNameLower = entityName.toLowerCase();

// Extrae "BIB" (los primeros 3 caracteres)
const codePrefix = entityCode.slice(0, 3);

// ============================================
// SECCIÓN 3: Validaciones con búsqueda
// ============================================

const hasValidPrefix = entityCode.startsWith("BIB");
const descriptionIsRelevant = entityDescription.includes("ADSO");
const hasValidSuffix = entityCode.endsWith("JUAN-REY");

// ============================================
// SECCIÓN 4: Generación de la ficha principal
// ============================================

const separator = "=".repeat(50);
const subSeparator = "-".repeat(50);

const mainCard = `
${separator}
    ${DOMAIN_NAME.toUpperCase()} — CONTROL DE MATERIAL
${separator}
Libro:         ${entityNameUpper}
Categoría:     ${entityCategory}
Identificador: ${entityCode}
Ref. Interna:  ${codePrefix}
Días Préstamo: ${mainValue}
Estado:        ${isActive ? "✅ DISPONIBLE" : "❌ EN PRÉSTAMO"}

${subSeparator}
SINOPSIS:
${entityDescription}
${separator}
`;

console.log(mainCard);

// ============================================
// SECCIÓN 5: Validaciones en Consola
// ============================================

console.log("--- Reporte de Integridad de Datos ---");
console.log(`¿El prefijo '${codePrefix}' es correcto?: ${hasValidPrefix}`);
console.log(`¿El material es relevante para ADSO?: ${descriptionIsRelevant}`);
console.log(`¿Contiene el sufijo de sede 'JUAN-REY'?: ${hasValidSuffix}`);
console.log("");

// ============================================
// SECCIÓN 6: Mensaje de notificación corto
// ============================================

console.log("--- Notificación de Sistema ---");
// Limpiamos la notificación también con trim() para que se vea bien
const notification = `Notificación: El recurso "${entityName}" (${entityCode}) ha sido registrado exitosamente.`.trim();
console.log(notification);
console.log("");