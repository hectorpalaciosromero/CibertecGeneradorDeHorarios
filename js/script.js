//Proyecto desarrollado por Hector Fernando Palacios Romero
//Publicado repositorio GitHub 25/01/2025
document.addEventListener('DOMContentLoaded', () => {

    // Referencias a elementos del DOM
    const horarioForm = document.getElementById('horarioForm');
    const horarioTableBody1 = document.querySelector('#horarioTable1 tbody');
    const horarioTableBody2 = document.querySelector('#horarioTable2 tbody');
    const searchInput1 = document.getElementById('searchInput1');
    const searchInput2 = document.getElementById('searchInput2');
    const exportAllBtn = document.getElementById('exportAllBtn');
    const exportBtns = document.querySelectorAll('.exportBtn');

    // Arreglo para almacenar las entradas de horarios
    let horarioEntries = [];

    // Cargar datos desde Local Storage si existen
    if (localStorage.getItem('horarioEntries')) {
        horarioEntries = JSON.parse(localStorage.getItem('horarioEntries'));
        // Añadir cada entrada a la tabla correspondiente
        horarioEntries.forEach(addEntryToTable);
    }

    // Evento al enviar el formulario
    horarioForm.addEventListener('submit', event => {
        event.preventDefault(); // Evita el envio del formulario

        // Obtener valores de los campos del formulario
        const nombreCurso = document.getElementById('nombreCurso').value.trim();
        const modulo = document.getElementById('modulo').value;
        const diaSemana = document.getElementById('diaSemana').value;
        const horaInicio = document.getElementById('horaInicio').value;
        const horaFin = document.getElementById('horaFin').value;

        // Validacion de campos vacios
        if (!nombreCurso || !modulo || !diaSemana || !horaInicio || !horaFin) {
            alert('Por favor, completa todos los campos.');
            return;
        }

        // Validacion de horas
        if (horaFin <= horaInicio) {
            alert('La hora de fin debe ser mayor que la hora de inicio.');
            return;
        }

        // Verificar si el horario choca con otro existente en el mismo modulo y dia
        if (isOverlapping(modulo, diaSemana, horaInicio, horaFin)) {
            alert('Este horario choca con otro existente en el mismo módulo.');
            return;
        }

        // Crear un nuevo objeto de entrada de horario
        const newEntry = {
            id: Date.now(), 
            nombreCurso,
            modulo,
            diaSemana,
            horaInicio,
            horaFin
        };

        // Añadir la nueva entrada al arreglo y a la tabla
        horarioEntries.push(newEntry);
        addEntryToTable(newEntry);
        saveEntries(); // Guardar los cambios en Local Storage

        // Reiniciar el formulario
        horarioForm.reset();
    });

    /**
     * Funcion para añadir una entrada a la tabla correspondiente
     * @param {Object} entry
     */
    function addEntryToTable(entry) {
        // Crear una nueva fila en la tabla
        const row = document.createElement('tr');
        row.dataset.id = entry.id; // Asigna ID como atributo de datos

        // Insertar las celdas con los datos
        row.innerHTML = `
            <td>${entry.nombreCurso}</td>
            <td>${entry.diaSemana}</td>
            <td>${entry.horaInicio}</td>
            <td>${entry.horaFin}</td>
            <td class="actions">
                <button class="edit-btn">Editar</button>
                <button class="delete-btn">Eliminar</button>
            </td>
        `;

        // Añadir eventos a los botones de editar y eliminar
        row.querySelector('.edit-btn').addEventListener('click', () => editEntry(entry.id));
        row.querySelector('.delete-btn').addEventListener('click', () => deleteEntry(entry.id));

        // Añadimos la fila a la tabla correspondiente segun el modulo
        if (entry.modulo === 'Primer Módulo') {
            horarioTableBody1.appendChild(row);
        } else if (entry.modulo === 'Segundo Módulo') {
            horarioTableBody2.appendChild(row);
        }
    }

    /**
     * Funcion para editar una entrada existente
     * @param {number} id - ID de la entrada a editar
     */
    function editEntry(id) {
        // Buscar la entrada en el arreglo
        const entry = horarioEntries.find(e => e.id === id);
        if (entry) {
            // Rellenar el formulario con los datos de la entrada
            document.getElementById('nombreCurso').value = entry.nombreCurso;
            document.getElementById('modulo').value = entry.modulo;
            document.getElementById('diaSemana').value = entry.diaSemana;
            document.getElementById('horaInicio').value = entry.horaInicio;
            document.getElementById('horaFin').value = entry.horaFin;

            // Eliminar la entrada actual
            deleteEntry(id);
        }
    }

    /**
     * Funcion para eliminar una entrada
     * @param {number} id - ID de la entrada a eliminar
     */
    function deleteEntry(id) {
        // Filtrar la entrada del arreglo
        horarioEntries = horarioEntries.filter(e => e.id !== id);
        // Buscar y eliminar la fila en la tabla del primer modulo
        const row1 = horarioTableBody1.querySelector(`tr[data-id='${id}']`);
        if (row1) {
            horarioTableBody1.removeChild(row1);
        }
        // Buscar y eliminar la fila en la tabla del segundo modulo
        const row2 = horarioTableBody2.querySelector(`tr[data-id='${id}']`);
        if (row2) {
            horarioTableBody2.removeChild(row2);
        }
        saveEntries(); // Guardar los cambios en Local Storage
    }

    /**
     * Función para verificar si un horario choca con otro existente
     * @param {string} modulo - Módulo al que pertenece el horario
     * @param {string} diaSemana - Día de la semana
     * @param {string} horaInicio - Hora de inicio
     * @param {string} horaFin - Hora de fin
     * @returns {boolean} - Verdadero si hay choque, falso si no
     */
    function isOverlapping(modulo, diaSemana, horaInicio, horaFin) {
        return horarioEntries.some(entry => {
            if (entry.modulo === modulo && entry.diaSemana === diaSemana) {
                return (horaInicio < entry.horaFin && horaFin > entry.horaInicio);
            }
            return false;
        });
    }

    /**
     * Función para guardar las entradas en Local Storage
     */
    function saveEntries() {
        localStorage.setItem('horarioEntries', JSON.stringify(horarioEntries));
    }

    // Funcionalidad de busqueda para el primer modulo
    searchInput1.addEventListener('input', () => {
        const searchTerm = searchInput1.value.toLowerCase();
        const rows = horarioTableBody1.querySelectorAll('tr');
        rows.forEach(row => {
            const nombreCurso = row.cells[0].textContent.toLowerCase();
            const diaSemana = row.cells[1].textContent.toLowerCase();
            // Mostrar u ocultar filas segun el termino de busqueda
            if (nombreCurso.includes(searchTerm) || diaSemana.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });

    // Funcionalidad de busqueda para el segundo modulo
    searchInput2.addEventListener('input', () => {
        const searchTerm = searchInput2.value.toLowerCase();
        const rows = horarioTableBody2.querySelectorAll('tr');
        rows.forEach(row => {
            const nombreCurso = row.cells[0].textContent.toLowerCase();
            const diaSemana = row.cells[1].textContent.toLowerCase();
            // Mostrar u ocultar filas segun el termino de busqueda
            if (nombreCurso.includes(searchTerm) || diaSemana.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });

    // Evento para exportar a PDF por modulo
    exportBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modulo = btn.getAttribute('data-modulo');
            exportModuleToPDF(modulo);
        });
    });

    /**
     * Funcion para exportar los horarios de un modulo a PDF
     * @param {string} modulo - Modulo a exportar
     */
    function exportModuleToPDF(modulo) {
        // Filtrar las entradas del modulo seleccionado
        const entriesModulo = horarioEntries.filter(entry => entry.modulo === modulo);

        if (entriesModulo.length === 0) {
            alert(`No hay horarios para exportar en ${modulo}.`);
            return;
        }

        // Crear un nuevo documento PDF
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Añadir titulo al PDF
        doc.setFontSize(16);
        doc.text(`Horario ${modulo}`, 14, 20);

        // Preparar los datos para la tabla
        const data = entriesModulo.map(entry => [
            entry.nombreCurso,
            entry.diaSemana,
            entry.horaInicio,
            entry.horaFin
        ]);

        // Añadir la tabla al PDF
        doc.autoTable({
            head: [['Curso', 'Día', 'Hora de Inicio', 'Hora de Fin']],
            body: data,
            startY: 30,
        });

        // Guardar el PDF con un nombre especifico
        doc.save(`horario_${modulo.replace(' ', '_').toLowerCase()}.pdf`);
    }

    // Evento para exportar todo el horario a PDF
    exportAllBtn.addEventListener('click', () => {
        if (horarioEntries.length === 0) {
            alert('No hay horarios para exportar.');
            return;
        }

        // Crear un nuevo documento PDF
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(16);
        doc.text('Horario Completo', 14, 20);

        let yPosition = 30; // Posicion vertical inicial

        // Exportar horarios de cada modulo
        ['Primer Módulo', 'Segundo Módulo'].forEach(modulo => {
            const entriesModulo = horarioEntries.filter(entry => entry.modulo === modulo);
            if (entriesModulo.length > 0) {
                doc.setFontSize(14);
                doc.text(modulo, 14, yPosition);
                yPosition += 6;

                const data = entriesModulo.map(entry => [
                    entry.nombreCurso,
                    entry.diaSemana,
                    entry.horaInicio,
                    entry.horaFin
                ]);

                // Añadir la tabla al PDF
                doc.autoTable({
                    head: [['Curso', 'Día', 'Hora de Inicio', 'Hora de Fin']],
                    body: data,
                    startY: yPosition,
                });

                // Actualizar la posicion vertical para la siguiente tabla
                yPosition = doc.lastAutoTable.finalY + 10;
            }
        });

        // Guardar el PDF
        doc.save('horario_completo.pdf');
    });

});



