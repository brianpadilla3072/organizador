// Punto de entrada principal de la aplicación
import { initFirebase } from './modules/auth.js';
import { initSecurityDOM, requestAccess } from './modules/security.js';
import { initScheduleDOM, setupScheduleListener, openEditModal } from './modules/schedule.js';
import { initPersonnelDOM, setupPersonnelListener, openPersonnelModalWithAccess } from './modules/personnel.js';
import { initServicesDOM, setupServicesListener, openServiceNameModalWithAccess } from './modules/services.js';

// Inicializar aplicación
const initApp = async () => {
    // 1. Inicializar Firebase y autenticación
    const authResult = await initFirebase();

    if (!authResult.success) {
        console.error("No se pudo inicializar Firebase");
        return;
    }

    // 2. Inicializar módulos de DOM
    initSecurityDOM();
    initScheduleDOM();
    initPersonnelDOM();
    initServicesDOM();

    // 3. Configurar listeners de tiempo real
    setupScheduleListener();
    setupPersonnelListener();
    setupServicesListener();

    // 4. Configurar botón de agregar evento (con protección de acceso)
    const addEventBtn = document.getElementById('add-event-btn');
    if (addEventBtn) {
        addEventBtn.onclick = () => requestAccess(() => openEditModal());
    }

    // 5. Proteger botones de gestión
    const openPersonnelBtn = document.getElementById('open-personnel-modal-btn');
    if (openPersonnelBtn) {
        openPersonnelBtn.onclick = () => requestAccess(() => openPersonnelModalWithAccess());
    }

    const openServiceNameBtn = document.getElementById('open-service-name-modal-btn');
    if (openServiceNameBtn) {
        openServiceNameBtn.onclick = () => requestAccess(() => openServiceNameModalWithAccess());
    }
};

// Ejecutar al cargar la página
window.onload = initApp;
