//Proyecto desarrollado por Hector Fernando Palacios Romero
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM
    const registroForm = document.getElementById('registroForm');
    const messageContainer = document.getElementById('formMessage');

    // Arreglo para almacenar los usuarios registrados (de momento no usare una base de datos real)
    let registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    // Evento al enviar el formulario
    registroForm.addEventListener('submit', handleFormSubmit);

    /**
     * Maneja el evento de envío del formulario
     * @param {Event} event - Evento del formulario
     */
    function handleFormSubmit(event) {
        event.preventDefault(); // Evitar envio por defecto del formulario

        // Obtener valores del formulario
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();

        // Validaciones del formulario
        const validationResult = validateForm(email, password, confirmPassword);
        if (!validationResult.isValid) {
            showMessage(validationResult.message, 'error');
            return;
        }

        // Comprobar si el correo ya esta registrado
        if (isUserRegistered(email)) {
            showMessage('Este correo electrónico ya está registrado.', 'error');
            return;
        }

        // Crear un nuevo objeto de usuario
        const newUser = { email, password };

        // Guardar el nuevo usuario en el arreglo
        registeredUsers.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

        // Mostrar mensaje de exito y redirigir despues de 2 segundos
        showMessage('¡Registro exitoso! Puedes iniciar sesión ahora.', 'success');
        setTimeout(() => {
            window.location.href = 'iniciar-sesion.html'; // Redirigir al iniciar-sesion.html despues de 2 segundos
        }, 2000);

        // Limpiar el formulario
        registroForm.reset();
    }

    /**
     * Valido los campos del formulario
     * @param {string} email - Correo electronico
     * @param {string} password - Contraseña
     * @param {string} confirmPassword - Confirmación de contraseña
     * @returns {Object} - Resultado de la validación {isValid: boolean, message: string}
     */
    function validateForm(email, password, confirmPassword) {
        if (!email || !password || !confirmPassword) {
            return { isValid: false, message: 'Por favor, completa todos los campos.' };
        }

        if (!validateEmail(email)) {
            return { isValid: false, message: 'Por favor, ingresa un correo electrónico válido.' };
        }

        if (password !== confirmPassword) {
            return { isValid: false, message: 'Las contraseñas no coinciden.' };
        }

        if (password.length < 6) {
            return { isValid: false, message: 'La contraseña debe tener al menos 6 caracteres.' };
        }

        return { isValid: true, message: '' };
    }

    /**
     * Validar el formato del correo electronico
     * @param {string} email - Correo electronico
     * @returns {boolean} - Verdadero si el correo es valido, falso si no lo es
     */
    function validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    /**
     * Verificar si el usuario ya está registrado
     * @param {string} email - Correo electronico
     * @returns {boolean} - Verdadero si el usuario existe, falso si no
     */
    function isUserRegistered(email) {
        return registeredUsers.some(user => user.email === email);
    }

    /**
     * Mostrar mensajes en la interfaz
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de mensaje ('success' o 'error')
     */
    function showMessage(message, type) {
        messageContainer.textContent = message;
        messageContainer.className = `mensaje ${type}`;

        // Limpiar mensaje despues de 3 segundos
        setTimeout(() => {
            messageContainer.textContent = '';
            messageContainer.className = '';
        }, 3000);
    }
});
