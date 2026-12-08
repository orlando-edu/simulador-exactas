// ============================================================
// CONFIGURACIÓN DE CLAVES Y CÓDIGOS VIGENTES - SIMULADOR EXACTAS
// ============================================================

const STORAGE_KEY = 'simulador_exactas_licencia';

// 1. Token secreto para la URL de redirección automática de Mercado Pago
// En Mercado Pago, configura la URL de retorno (Pago aprobado) como:
// https://github.io
const TOKEN_MERCADOPAGO = 'EXACTAS_FULL_9842';

// 2. Lista de 100 códigos individuales de Pago Único (365 días de acceso)
const CODIGOS_INDIVIDUALES = [
  'EX26-A7K9', 'EX26-B3M8', 'EX26-C9P2', 'EX26-D4R7', 'EX26-E8T3',
  'EX26-F2W6', 'EX26-G6Y4', 'EX26-H5Z9', 'EX26-J9B2', 'EX26-K3D8',
  'EX26-L7F4', 'EX26-M4G9', 'EX26-N8H2', 'EX26-P2J7', 'EX26-Q6K3',
  'EX26-R5L8', 'EX26-S9M4', 'EX26-T3N7', 'EX26-U7P2', 'EX26-V4Q9',
  'EX26-W8R3', 'EX26-X2S6', 'EX26-Y6T8', 'EX26-Z5U4', 'EX26-A9V2',
  'EX26-B4W7', 'EX26-C8X3', 'EX26-D2Y9', 'EX26-E6Z4', 'EX26-F5A8',
  'EX26-G9B3', 'EX26-H3C7', 'EX26-J7D2', 'EX26-K4E9', 'EX26-L8F3',
  'EX26-M2G6', 'EX26-N6H8', 'EX26-P5J4', 'EX26-Q9K2', 'EX26-R3L7',
  'EX26-S7M3', 'EX26-T4N9', 'EX26-U8P4', 'EX26-V2Q8', 'EX26-W6R2',
  'EX26-X5S7', 'EX26-Y9T3', 'EX26-Z3U8', 'EX26-A8V4', 'EX26-B2W9',
  'EX26-C6X3', 'EX26-D5Y7', 'EX26-E9Z2', 'EX26-F3A6', 'EX26-G7B8',
  'EX26-H4C4', 'EX26-J8D9', 'EX26-K2E3', 'EX26-L6F7', 'EX26-M5G2',
  'EX26-N9H6', 'EX26-P3J8', 'EX26-Q7K4', 'EX26-R4L9', 'EX26-S8M3',
  'EX26-T2N7', 'EX26-U6P2', 'EX26-V5Q6', 'EX26-W9R8', 'EX26-X3S4',
  'EX26-Y7T9', 'EX26-Z4U3', 'EX26-A2V7', 'EX26-B6W2', 'EX26-C5X8',
  'EX26-D9Y4', 'EX26-E3Z9', 'EX26-F7A3', 'EX26-G4B7', 'EX26-H8C2',
  'EX26-J2D6', 'EX26-K6E8', 'EX26-L5F4', 'EX26-M9G9', 'EX26-N3H3',
  'EX26-P7J7', 'EX26-Q4K2', 'EX26-R8L6', 'EX26-S2M8', 'EX26-T6N4',
  'EX26-U5P9', 'EX26-V9Q3', 'EX26-W3R7', 'EX26-X7S2', 'EX26-Y4T6',
  'EX26-Z8U8', 'EX26-A3V4', 'EX26-B7W9', 'EX26-C4X3', 'EX26-D8Y7',
  'PROFE-VIP'
];

// 3. Códigos institucionales para Cooperadoras / Escuelas (los que ya tenías)
const CODIGOS_COOPERADORA = {
  'TECNICA463-2027': { dias: 365, escuela: 'E.E.T.P. N° 463' },
  'POLITECNICO-2027': { dias: 365, escuela: 'Instituto Politécnico' },
  'PRUEBA15': { dias: 15, escuela: 'Prueba Piloto Escolar' }
};

// ============================================================
// FUNCIONES DE ACTIVACIÓN Y VALIDACIÓN
// ============================================================

// 1. Verificar automáticamente si el usuario vuelve de pagar en Mercado Pago
function verificarRetornoPago() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('pago_ok');

  if (token === TOKEN_MERCADOPAGO) {
    activarLicencia(365, 'Pago Único Mercado Pago (1 Año)');
    // Limpiar la URL para que no compartan el enlace con el parámetro
    window.history.replaceState({}, document.title, window.location.pathname);
    alert('🎉 ¡Pago confirmado! Ya tenés acceso completo por 1 año a todas las materias y años, incluso sin internet.');
  }
}

// 2. Activar licencia por código (sirve tanto para códigos individuales como de escuelas)
function canjearCodigoManual(codigoIngresado) {
  if (!codigoIngresado) {
    return { exito: false, mensaje: 'Por favor, ingresá un código.' };
  }

  const codigoLimpio = codigoIngresado.trim().toUpperCase();

  // Primero revisa si es uno de los 100 códigos individuales (EX26-...)
  if (CODIGOS_INDIVIDUALES.includes(codigoLimpio)) {
    activarLicencia(365, 'Pase Individual Anual');
    return { 
      exito: true, 
      mensaje: '✅ ¡Acceso Completo activado por 1 año (1º a 6º Año)!' 
    };
  }

  // Segundo revisa si es un código institucional / cooperadora
  const planEscuela = CODIGOS_COOPERADORA[codigoLimpio];
  if (planEscuela) {
    activarLicencia(planEscuela.dias, `Convenio ${planEscuela.escuela}`);
    return { 
      exito: true, 
      mensaje: `✅ ¡Acceso activado para ${planEscuela.escuela}!` 
    };
  }

  return { 
    exito: false, 
    mensaje: '❌ Código inválido o vencido. Verificalo e intentá nuevamente.' 
  };
}

// Alias por si alguna parte de tu código viejo llama a canjearCodigoEscuela()
function canjearCodigoEscuela(codigoIngresado) {
  return canjearCodigoManual(codigoIngresado);
}

// 3. Guardar vencimiento en el dispositivo y actualizar la pantalla al instante
function activarLicencia(diasValidez, origen) {
  const ahora = new Date();
  const vencimiento = new Date(ahora.getTime() + diasValidez * 24 * 60 * 60 * 1000);
  
  const datosLicencia = {
    activa: true,
    origen: origen,
    expira: vencimiento.getTime()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(datosLicencia));

  // Actualizar el botón verde "✅ Acceso Activo" en el header si existe
  if (typeof actualizarBotonLicencia === 'function') {
    actualizarBotonLicencia();
  }

  // Ocultar la pantalla de bloqueo si estaba visible
  const pantallaBloqueo = document.getElementById('pantalla-bloqueo-pro');
  if (pantallaBloqueo) {
    pantallaBloqueo.style.display = 'none';
  }
}

// 4. Función principal para consultar en cualquier parte de tu app
function tieneAccesoPremium() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  if (!guardado) return false;

  try {
    const datos = JSON.parse(guardado);
    const ahora = new Date().getTime();
    
    if (datos.activa && ahora < datos.expira) {
      return true; // Licencia vigente
    } else {
      localStorage.removeItem(STORAGE_KEY); // Caducó
      return false;
    }
  } catch (e) {
    return false;
  }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', verificarRetornoPago);

