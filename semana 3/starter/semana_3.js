// ============================================
// SECCIÓN 1: Datos del dominio (Biblioteca Juan Rey)
// ============================================

// Constantes base del sistema
const MULTA_POR_DIA = 1200;            // Valor ajustado, sin el guion bajo
const DIAS_PRESTAMO_ESTANDAR = 8;      // Días de préstamo para libros
const CAPACIDAD_SALA_INTERNET = 12;    // Cupos limitados en computadores
const VALOR_IMPRESION_BN = 500;        // Costo por hoja blanco y negro

// ============================================
// SECCIÓN 2: Operaciones aritméticas
// ============================================
console.log("=== Gestión de Servicios Juan Rey ===");

const diasDeMora = 3;
const totalSancion = MULTA_POR_DIA * diasDeMora;
console.log(`Multa por entrega tardía: $${totalSancion}`);

const hojasImpresas = 15;
const subtotalImpresion = hojasImpresas * VALOR_IMPRESION_BN;
console.log(`Costo total de impresiones: $${subtotalImpresion}`);

// Cálculo de disponibilidad de computadores
const equiposOcupados = 7;
const equiposLibres = CAPACIDAD_SALA_INTERNET - equiposOcupados;
console.log(`Computadores disponibles actualmente: ${equiposLibres}`);

console.log("");

// ============================================
// SECCIÓN 3: Asignación compuesta
// ============================================
console.log("=== Actualización de Inventario ===");

let librosEnSalaInfantil = 120;
console.log(`Libros infantiles al inicio: ${librosEnSalaInfantil}`);

// Llega una donación de la comunidad
librosEnSalaInfantil += 25; 
console.log(`Libros tras recibir donación vecinal: ${librosEnSalaInfantil}`);

// Se dan de baja libros por desgaste natural
librosEnSalaInfantil -= 5;
console.log(`Inventario final tras depuración: ${librosEnSalaInfantil}`);

console.log("");

// ============================================
// SECCIÓN 4: Comparación estricta
// ============================================
console.log("=== Validaciones de Sistema ===");

const tipoUsuario = "Afiliado";
const esAfiliado = tipoUsuario === "Afiliado";
console.log(`¿El usuario cuenta con carnet de la biblioteca?: ${esAfiliado}`);

const prestamosActivos = 3;
const alcanzoLimite = prestamosActivos === 5; // Límite máximo de 5
console.log(`¿El usuario ya alcanzó el límite de préstamos?: ${alcanzoLimite}`);

console.log("");

// ============================================
// SECCIÓN 5: Operadores lógicos
// ============================================
console.log("=== Lógica de Préstamo Circular ===");

const tieneCarnetAlDia = true;
const tieneMultasPendientes = false;

// Puede llevarse el libro si tiene carnet Y no debe multas
const autorizarPrestamo = tieneCarnetAlDia && !tieneMultasPendientes;
console.log(`¿Se autoriza la salida del material?: ${autorizarPrestamo}`);

const solicitaComputador = true;
const hayEquiposLibres = equiposLibres > 0;

// Acceso a internet: Si lo solicita Y hay cupo disponible
const asignarTurno = solicitaComputador && hayEquiposLibres;
console.log(`¿Se le asigna turno de internet?: ${asignarTurno}`);

console.log("");

// ============================================
// SECCIÓN 6: Resumen Final
// ============================================
console.log("=== Resumen de Turno: Biblioteca Juan Rey ===");
console.log(`Inventario Sala Infantil: ${librosEnSalaInfantil} unidades`);
console.log(`Estado Sala Internet: ${equiposOcupados}/${CAPACIDAD_SALA_INTERNET} puestos ocupados`);
console.log(`Recaudo por multas de hoy: $${totalSancion}`);
console.log("");