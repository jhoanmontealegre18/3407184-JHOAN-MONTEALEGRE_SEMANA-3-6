// ============================================
// SECCIÓN 1: Datos del elemento
// ============================================

const elementName = "Don Quijote de la Mancha"; 
const elementStatus = "active";      // "active" o "inactive"
const elementValue = 12;             // Días que lleva en préstamo
const elementType = "libro";         // "libro", "revista", "computador"
const elementInfo = {                // Objeto opcional con info extra
    ubicacion: "Pasillo A - Estante 3",
    categoria: "Clásicos"
};

// ============================================
// SECCIÓN 2: Clasificación con if / else if / else
// ============================================

let classification;

if (elementValue > 15) {
    classification = "CRÍTICA (Mora alta)";
} else if (elementValue > 8) {
    classification = "REGULAR (Próximo a vencer)";
} else {
    classification = "AL DÍA (Préstamo seguro)";
}

// ============================================
// SECCIÓN 3: Estado binario con operador ternario
// ============================================

const statusLabel = elementStatus === "active" ? "Habilitado para Sala" : "No disponible";

// ============================================
// SECCIÓN 4: Tipo con switch
// ============================================

let typeLabel;

switch (elementType) {
    case "libro":
        typeLabel = "Material Bibliográfico";
        break;
    case "revista":
        typeLabel = "Hemeroteca";
        break;
    case "computador":
        typeLabel = "Recurso Digital";
        break;
    default:
        typeLabel = "Categoría General";
}

// ============================================
// SECCIÓN 5: Valor por defecto con ?? (Nullish Coalescing)
// ============================================

const displayName = elementName ?? "Recurso sin nombre";
const infoDetail = elementInfo?.categoria ?? "Sin categoría asignada";

// ============================================
// SECCIÓN 6: Acceso seguro con ?. (Optional Chaining)
// ============================================

const safeProperty = elementInfo?.ubicacion ?? "Ubicación no especificada";

// ============================================
// SECCIÓN 7: Ficha de salida
// ============================================

console.log("\n" + "=".repeat(50));
console.log("   SISTEMA DE GESTIÓN - BIBLIOTECA JUAN REY");
console.log("=".repeat(50));
console.log(`Recurso:        ${displayName}`);
console.log(`Estado:         ${statusLabel}`);
console.log(`Días Trans.:    ${elementValue} días`);
console.log(`Clasificación:  ${classification}`);
console.log(`Tipo:           ${typeLabel}`);
console.log(`Detalle:        ${infoDetail}`);
console.log(`Ubicación:      ${safeProperty}`);
console.log("=".repeat(50) + "\n");