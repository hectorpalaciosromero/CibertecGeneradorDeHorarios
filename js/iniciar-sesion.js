//Proyecto desarrollado por Hector Fernando Palacios Romero
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM
    const loginForm = document.getElementById('loginForm');
    const messageContainer = document.getElementById('formMessage');

    // Obtener usuarios registrados desde localStorage
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    // Evento al enviar el formulario
    loginForm.addEventListener('submit', handleLoginSubmit);

    /**
     * Maneja el evento de envío del formulario
     * @param {Event} event - Evento del formulario
     */
    function handleLoginSubmit(event) {
        event.preventDefault(); // Evitar envío por defecto del formulario

        // Obtener valores del formulario
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // Validaciones del formulario
        const validationResult = validateForm(email, password);
        if (!validationResult.isValid) {
            showMessage(validationResult.message, 'error');
            return;
        }

        // Comprobar si las credenciales son correctas
        const user = registeredUsers.find(user => user.email === email && user.password === password);

        if (user) {
            showMessage('Inicio de sesión exitoso. Redirigiendo...', 'success');

            // Guardar el usuario actual en Local Storage
            localStorage.setItem('currentUser', JSON.stringify(user));

            // Redirigir después de 2 segundos
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        } else {
            showMessage('Credenciales incorrectas. Por favor, verifica tus datos.', 'error');
        }
    }

    /**
     * Valido los campos del formulario
     * @param {string} email - Correo electrónico
     * @param {string} password - Contraseña
     * @returns {Object} - Resultado de la validación {isValid: boolean, message: string}
     */
    function validateForm(email, password) {
        if (!email || !password) {
            return { isValid: false, message: 'Por favor, completa todos los campos.' };
        }

        if (!validateEmail(email)) {
            return { isValid: false, message: 'Por favor, ingresa un correo electrónico válido.' };
        }

        return { isValid: true, message: '' };
    }

    /**
     * Validar el formato del correo electrónico
     * @param {string} email - Correo electrónico
     * @returns {boolean} - Verdadero si el correo es válido, falso si no
     */
    function validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    /**
     * Mostrar mensajes en la interfaz
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de mensaje ('success' o 'error')
     */
    function showMessage(message, type) {
        messageContainer.textContent = message;
        messageContainer.className = `mensaje ${type}`;

        // Limpiar mensaje después de 3 segundos
        setTimeout(() => {
            messageContainer.textContent = '';
            messageContainer.className = '';
        }, 3000);
    }

    // Verificar si hay un usuario autenticado en una sesión previa
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        showMessage(`Ya estás autenticado como ${currentUser.email}. Redirigiendo...`, 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
});
