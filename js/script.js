// Precios de las entradas
const PRECIOS_ENTRADAS = {
  '1dia-109': 109,
  '2dias-199': 199,
  '3dias-279': 279,
  '4dias-349': 349,
  '5dias-399': 399,
  'anual-1299': 1299
};

// Precios de los extras
const PRECIOS_EXTRAS = {
  fastpass: 15,
  photopass: 169,
  seguro: 25
};

// Función para calcular el total
function calcularTotal() {
  const tipoEntrada = document.getElementById('tipoEntrada').value;
  const numPersonas = parseInt(document.getElementById('numPersonas').value) || 1;
  
  // Calcular precio de entradas
  let precioEntradas = 0;
  if (tipoEntrada && PRECIOS_ENTRADAS[tipoEntrada]) {
    const precioBase = PRECIOS_ENTRADAS[tipoEntrada];
    // Si es pase anual, no se multiplica por personas
    if (tipoEntrada === 'anual-1299') {
      precioEntradas = precioBase * numPersonas;
    } else {
      precioEntradas = precioBase * numPersonas;
    }
  }
  
  // Calcular precio de extras
  let precioExtras = 0;
  const fastPass = document.getElementById('fastPass').checked;
  const photoPass = document.getElementById('photoPass').checked;
  const seguro = document.getElementById('seguro').checked;
  
  if (fastPass) {
    precioExtras += PRECIOS_EXTRAS.fastpass * numPersonas;
  }
  if (photoPass) {
    precioExtras += PRECIOS_EXTRAS.photopass; // PhotoPass es por grupo
  }
  if (seguro) {
    precioExtras += PRECIOS_EXTRAS.seguro * numPersonas;
  }
  
  // Actualizar la interfaz
  document.getElementById('precioEntradas').textContent = `$${precioEntradas.toFixed(2)} USD`;
  document.getElementById('precioExtras').textContent = `$${precioExtras.toFixed(2)} USD`;
  document.getElementById('precioTotal').textContent = `$${(precioEntradas + precioExtras).toFixed(2)} USD`;
}

// Event listeners para actualizar el precio en tiempo real
document.addEventListener('DOMContentLoaded', function() {
  
  // Establecer fecha mínima (hoy)
  const fechaInput = document.getElementById('fechaVisita');
  const hoy = new Date().toISOString().split('T')[0];
  fechaInput.setAttribute('min', hoy);
  
  // Listeners para cálculo de precio
  document.getElementById('tipoEntrada').addEventListener('change', calcularTotal);
  document.getElementById('numPersonas').addEventListener('input', calcularTotal);
  document.getElementById('fastPass').addEventListener('change', calcularTotal);
  document.getElementById('photoPass').addEventListener('change', calcularTotal);
  document.getElementById('seguro').addEventListener('change', calcularTotal);
  
  // Validación del número de personas
  document.getElementById('numPersonas').addEventListener('input', function() {
    if (this.value < 1) this.value = 1;
    if (this.value > 10) this.value = 10;
  });
  
  // Manejo del formulario
  document.getElementById('formEntradas').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validar que se haya seleccionado un parque
    const parqueSeleccionado = document.querySelector('input[name="parque"]:checked');
    if (!parqueSeleccionado) {
      alert('Por favor selecciona un parque');
      return;
    }
    
    // Validar fecha
    const fechaSeleccionada = new Date(document.getElementById('fechaVisita').value);
    const fechaHoy = new Date();
    fechaHoy.setHours(0, 0, 0, 0);
    
    if (fechaSeleccionada < fechaHoy) {
      alert('La fecha de visita debe ser hoy o posterior');
      return;
    }
    
    // Recopilar datos del formulario
    const datosReserva = {
      parque: parqueSeleccionado.value,
      tipoEntrada: document.getElementById('tipoEntrada').value,
      fechaVisita: document.getElementById('fechaVisita').value,
      numPersonas: document.getElementById('numPersonas').value,
      nombre: document.getElementById('nombre').value,
      email: document.getElementById('email').value,
      telefono: document.getElementById('telefono').value,
      pais: document.getElementById('pais').value,
      extras: {
        fastPass: document.getElementById('fastPass').checked,
        photoPass: document.getElementById('photoPass').checked,
        seguro: document.getElementById('seguro').checked
      },
      precioTotal: document.getElementById('precioTotal').textContent
    };
    
    // Mostrar confirmación
    const mensaje = `
    ✅ RESUMEN DE TU RESERVA
    
    Parque: ${datosReserva.parque}
    Fecha: ${new Date(datosReserva.fechaVisita).toLocaleDateString('es-AR')}
    Personas: ${datosReserva.numPersonas}
    
    Nombre: ${datosReserva.nombre}
    Email: ${datosReserva.email}
    
    TOTAL: ${datosReserva.precioTotal}
    
    ¿Deseas proceder al pago?
    `;
    
    if (confirm(mensaje)) {
      // Aquí iría la integración con la pasarela de pago
      alert('🎉 ¡Gracias por tu compra! Serás redirigido a la pasarela de pago...');
      
      // Simular redirección (en producción iría a una página de pago real)
      console.log('Datos de la reserva:', datosReserva);
      
      // Opcional: Limpiar formulario
      // this.reset();
      // calcularTotal();
    }
  });
  
  // Resaltar la opción de parque seleccionada
  const radioParques = document.querySelectorAll('input[name="parque"]');
  radioParques.forEach(radio => {
    radio.addEventListener('change', function() {
      // Remover clase de todos
      document.querySelectorAll('.ticket-option').forEach(option => {
        option.classList.remove('selected');
      });
      // Agregar clase al seleccionado
      if (this.checked) {
        this.closest('.ticket-option').classList.add('selected');
      }
    });
  });
  
});

// Función para formatear números como moneda
function formatCurrency(amount) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}