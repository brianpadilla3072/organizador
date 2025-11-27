import { collection, query, onSnapshot, addDoc, doc, deleteDoc, Timestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getDb, getUserId, getCollectionPathsInstance } from './auth.js';

let serviceNameList = [];
let serviceNameModal, serviceNameForm, serviceNameInput, serviceNameListDiv, assignedServiceSelect;

// Inicializar referencias DOM
export const initServicesDOM = () => {
    serviceNameModal = document.getElementById('service-name-modal');
    serviceNameForm = document.getElementById('service-name-form');
    serviceNameInput = document.getElementById('serviceNameInput');
    serviceNameListDiv = document.getElementById('service-name-list');
    assignedServiceSelect = document.getElementById('serviceName');

    setupEventListeners();
};

// Configurar event listeners
const setupEventListeners = () => {
    const openServiceNameBtn = document.getElementById('open-service-name-modal-btn');
    if (openServiceNameBtn) {
        openServiceNameBtn.onclick = () => {
            openServiceNameModal();
        };
    }

    const closeServiceNameBtn = document.getElementById('close-service-name-modal-btn');
    if (closeServiceNameBtn) {
        closeServiceNameBtn.onclick = closeServiceNameModal;
    }

    if (serviceNameForm) {
        serviceNameForm.onsubmit = handleServiceNameSubmit;
    }
};

// Abrir modal de nombres de servicio
const openServiceNameModal = () => {
    if (!serviceNameModal) return;
    serviceNameModal.classList.remove('hidden');

    const eventModal = document.getElementById('event-modal');
    if (eventModal) eventModal.classList.add('hidden');

    serviceNameForm.reset();
    renderServiceNameListInModal();
    serviceNameInput.focus();
};

// Cerrar modal de nombres de servicio
const closeServiceNameModal = () => {
    if (!serviceNameModal) return;
    serviceNameModal.classList.add('hidden');

    const eventModal = document.getElementById('event-modal');
    if (eventModal) eventModal.classList.remove('hidden');
};

// Configurar listener de tiempo real
export const setupServicesListener = () => {
    const db = getDb();
    const paths = getCollectionPathsInstance();

    if (!db || !paths) return;

    const qServiceNames = query(collection(db, paths.serviceNames));

    onSnapshot(qServiceNames, (querySnapshot) => {
        serviceNameList = [];
        querySnapshot.forEach((docSnap) => {
            serviceNameList.push({ id: docSnap.id, ...docSnap.data() });
        });
        serviceNameList.sort((a, b) => a.name.localeCompare(b.name));
        renderServiceDropdown();
    }, (error) => {
        console.error("Error al escuchar nombres de servicio:", error);
    });
};

// Renderizar dropdown de servicios
export const renderServiceDropdown = () => {
    if (!assignedServiceSelect) return;

    assignedServiceSelect.innerHTML = '<option value="" disabled selected>Selecciona un servicio...</option>';

    if (serviceNameList.length > 0) {
        serviceNameList.forEach(service => {
            const option = document.createElement('option');
            option.value = service.name;
            option.textContent = service.name;
            assignedServiceSelect.appendChild(option);
        });
    } else {
        assignedServiceSelect.innerHTML = '<option value="" disabled selected>Añade un servicio con el botón +</option>';
    }

    renderServiceNameListInModal();
};

// Renderizar lista en modal
const renderServiceNameListInModal = () => {
    if (!serviceNameListDiv) return;

    serviceNameListDiv.innerHTML = '';

    if (serviceNameList.length === 0) {
        serviceNameListDiv.innerHTML = '<p class="text-gray-500 text-sm italic">No hay nombres de servicio guardados.</p>';
        return;
    }

    serviceNameList.forEach(service => {
        const item = document.createElement('div');
        item.className = 'flex justify-between items-center bg-gray-700 p-2 rounded-lg mb-2';
        item.innerHTML = `
            <span class="text-white">${service.name}</span>
            <button type="button" data-id="${service.id}"
                    class="delete-service-name-btn text-red-400 hover:text-red-500 ml-4 transition duration-150" title="Eliminar servicio">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
        `;
        serviceNameListDiv.appendChild(item);
    });

    // Adjuntar escuchadores
    document.querySelectorAll('.delete-service-name-btn').forEach(button => {
        button.onclick = (e) => {
            const serviceId = e.currentTarget.dataset.id;
            deleteServiceName(serviceId);
        };
    });
};

// Manejar envío de formulario
const handleServiceNameSubmit = async (e) => {
    e.preventDefault();

    const name = serviceNameInput.value.trim();
    if (!name) return;

    if (serviceNameList.some(s => s.name.toUpperCase() === name.toUpperCase())) {
        window.alert(`"${name}" ya existe.`);
        return;
    }

    const db = getDb();
    const paths = getCollectionPathsInstance();

    try {
        await addDoc(collection(db, paths.serviceNames), {
            name: name,
            createdAt: Timestamp.now(),
            createdBy: getUserId(),
        });
        serviceNameInput.value = '';
    } catch (error) {
        console.error("Error al agregar nombre de servicio:", error);
        window.alert(`Error: ${error.message}`);
    }
};

// Eliminar nombre de servicio
const deleteServiceName = async (docId) => {
    if (!docId) return;
    if (!window.confirm('¿Eliminar este nombre de servicio? Los servicios ya programados NO se modificarán.')) return;

    const db = getDb();
    const paths = getCollectionPathsInstance();

    try {
        await deleteDoc(doc(db, paths.serviceNames, docId));
    } catch (error) {
        console.error("Error al eliminar nombre de servicio:", error);
        window.alert(`Error: ${error.message}`);
    }
};

// Exportar para uso en módulo de seguridad
export const openServiceNameModalWithAccess = openServiceNameModal;
