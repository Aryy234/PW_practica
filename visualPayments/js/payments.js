// ===== ESPERA A QUE EL DOM ESTÉ COMPLETAMENTE CARGADO =====
document.addEventListener("DOMContentLoaded", function () {
  // ===== OBTENER REFERENCIAS A LOS ELEMENTOS DEL FORMULARIO =====
  const form = document.getElementById("card-form");
  const nameInput = document.getElementById("Name-Card");
  const cardInput = document.getElementById("Card-Number");
  const dateInput = document.getElementById("Expiration-Date");
  const cvvInput = document.getElementById("CVV");

  // ===== REFERENCIAS A LOS MENSAJES DE ERROR =====
  const errorName = document.getElementById("error-name");
  const errorCard = document.getElementById("error-card");
  const errorDate = document.getElementById("error-date");
  const errorCvv = document.getElementById("error-cvv");
  const successMessage = document.getElementById("success-message");

  // ===== FUNCIÓN PARA MOSTRAR MENSAJE DE ERROR =====
  function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.style.display = "block";
  }

  // ===== FUNCIÓN PARA OCULTAR MENSAJE DE ERROR =====
  function hideError(errorElement) {
    errorElement.textContent = "";
    errorElement.style.display = "none";
  }

  // ===== VALIDACIÓN: NOMBRE DEL TITULAR (solo letras y espacios) =====
  function validateName() {
    const nameValue = nameInput.value.trim();
    const namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/; // Solo letras y espacios

    if (nameValue === "") {
      showError(errorName, "El nombre es obligatorio");
      return false;
    }

    if (!namePattern.test(nameValue)) {
      showError(errorName, "El nombre solo puede contener letras");
      return false;
    }

    if (nameValue.length < 3) {
      showError(errorName, "El nombre debe tener al menos 3 caracteres");
      return false;
    }

    hideError(errorName);
    return true;
  }

  // ===== VALIDACIÓN: NÚMERO DE TARJETA (16 dígitos) =====
  function validateCardNumber() {
    const cardValue = cardInput.value.trim();
    const cardPattern = /^\d{16}$/; // Exactamente 16 dígitos

    if (cardValue === "") {
      showError(errorCard, "El número de tarjeta es obligatorio");
      return false;
    }

    if (!cardPattern.test(cardValue)) {
      showError(
        errorCard,
        "El número de tarjeta debe tener exactamente 16 dígitos"
      );
      return false;
    }

    hideError(errorCard);
    return true;
  }

  // ===== VALIDACIÓN: FECHA DE EXPIRACIÓN (no debe estar vencida) =====
  function validateExpirationDate() {
    const dateValue = dateInput.value;

    if (dateValue === "") {
      showError(errorDate, "La fecha de expiración es obligatoria");
      return false;
    }

    const selectedDate = new Date(dateValue);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Resetear la hora para comparar solo fechas

    if (selectedDate < today) {
      showError(
        errorDate,
        "La tarjeta está vencida. Selecciona una fecha válida"
      );
      return false;
    }

    hideError(errorDate);
    return true;
  }

  // ===== VALIDACIÓN: CVV (3 dígitos exactos) =====
  function validateCVV() {
    const cvvValue = cvvInput.value.trim();
    const cvvPattern = /^\d{3}$/; // Exactamente 3 dígitos

    if (cvvValue === "") {
      showError(errorCvv, "El CVV es obligatorio");
      return false;
    }

    if (!cvvPattern.test(cvvValue)) {
      showError(errorCvv, "El CVV debe tener exactamente 3 dígitos");
      return false;
    }

    hideError(errorCvv);
    return true;
  }

  // ===== VALIDACIÓN EN TIEMPO REAL (mientras el usuario escribe) =====
  nameInput.addEventListener("blur", validateName); // Se ejecuta al salir del campo
  cardInput.addEventListener("blur", validateCardNumber);
  dateInput.addEventListener("blur", validateExpirationDate);
  cvvInput.addEventListener("blur", validateCVV);

  // ===== LIMITAR CARACTERES EN TIEMPO REAL =====
  // Limitar solo números en el campo de tarjeta
  cardInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, ""); // Elimina todo lo que no sea dígito
    if (this.value.length > 16) {
      this.value = this.value.slice(0, 16); // Máximo 16 dígitos
    }
  });

  // Limitar solo números en CVV
  cvvInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, ""); // Elimina todo lo que no sea dígito
    if (this.value.length > 3) {
      this.value = this.value.slice(0, 3); // Máximo 3 dígitos
    }
  });

  // Limitar solo letras en nombre
  nameInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, ""); // Solo letras y espacios
  });

  // ===== VALIDACIÓN AL ENVIAR EL FORMULARIO =====
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita que el formulario se envíe de forma tradicional

    // Validar todos los campos
    const isNameValid = validateName();
    const isCardValid = validateCardNumber();
    const isDateValid = validateExpirationDate();
    const isCvvValid = validateCVV();

    // Si todos los campos son válidos
    if (isNameValid && isCardValid && isDateValid && isCvvValid) {
      // Aquí podrías procesar el pago
      console.log("Formulario válido. Procesando pago...");

      // Mostrar mensaje de éxito
      successMessage.style.display = "block";

      // Opcional: Limpiar el formulario después de 2 segundos
      setTimeout(function () {
        form.reset();
        successMessage.style.display = "none";
      }, 3000); // Oculta el mensaje después de 3 segundos

      // Limpiar todos los mensajes de error
      hideError(errorName);
      hideError(errorCard);
      hideError(errorDate);
      hideError(errorCvv);
    } else {
      // Ocultar mensaje de éxito si hay errores
      successMessage.style.display = "none";
      console.log("Formulario inválido. Por favor corrige los errores.");
    }
  });
});
