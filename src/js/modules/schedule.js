import { collection, query, onSnapshot, addDoc, doc, updateDoc, deleteDoc, Timestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getDb, getUserId, getCollectionPathsInstance } from './auth.js';
import { getAuthStatus } from './security.js';

let allEvents = [];
let scheduleList, loadingIndicator;
let modal, eventForm, deleteButton;
let editingDocId = null;

// Inicializar referencias DOM
export const initScheduleDOM = () => {
    scheduleList = document.getElementById('schedule-list');
    loadingIndicator = document.getElementById('loading-indicator');
    modal = document.getElementById('event-modal');
    eventForm = document.getElementById('event-form');
    deleteButton = document.getElementById('delete-event-btn');

    setupEventListeners();
};

// Configurar event listeners
const setupEventListeners = () => {
    const closeModalBtn = document.getElementById('close-modal-btn');
    if (closeModalBtn) {
        closeModalBtn.onclick = closeModal;
    }

    if (eventForm) {
        eventForm.onsubmit = handleFormSubmit;
    }

    if (deleteButton) {
        deleteButton.onclick = handleDelete;
    }

    // Escuchar cambios de autorización
    window.addEventListener('authStateChanged', () => {
        renderSchedule(allEvents);
    });
};

// Configurar listener de tiempo real
export const setupScheduleListener = () => {
    const db = getDb();
    const paths = getCollectionPathsInstance();

    if (!db || !paths) return;

    loadingIndicator.classList.remove('hidden');

    const qServices = query(collection(db, paths.services));

    onSnapshot(qServices, (querySnapshot) => {
        allEvents = [];
        querySnapshot.forEach((docSnap) => {
            allEvents.push({ id: docSnap.id, ...docSnap.data() });
        });

        allEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        renderSchedule(allEvents);
        loadingIndicator.classList.add('hidden');
    }, (error) => {
        console.error("Error al escuchar servicios:", error);
        loadingIndicator.textContent = "Error al cargar el cronograma.";
    });
};

// Renderizar cronograma
export const renderSchedule = (events) => {
    if (!scheduleList) return;

    scheduleList.innerHTML = '';

    if (events.length === 0) {
        scheduleList.innerHTML = '<p class="text-center text-gray-500 mt-8">No hay servicios programados. ¡Agrega el primero!</p>';
        return;
    }

    const isAuthorized = getAuthStatus();

    // Agrupar eventos por fecha
    const groupedEvents = events.reduce((acc, event) => {
        const dateKey = event.date;
        if (!acc[dateKey]) {
            acc[dateKey] = [];
        }
        acc[dateKey].push(event);
        return acc;
    }, {});

    // Renderizar grupos
    for (const dateKey in groupedEvents) {
        const dailyEvents = groupedEvents[dateKey];

        const dateObj = new Date(dateKey + 'T00:00:00');
        const monthYear = dateObj.toLocaleDateString('es-ES', { year: '2-digit', month: 'short' }).toUpperCase().replace('.', '');
        const day = dateObj.getDate().toString().padStart(2, '0');
        const dayOfWeek = dateObj.toLocaleDateString('es-ES', { weekday: 'long' });

        const mainDateCard = document.createElement('div');
        mainDateCard.className = 'event-card p-4 rounded-xl shadow-lg flex items-start space-x-4 relative group';
        mainDateCard.setAttribute('data-date', dateKey);

        // Bloque de fecha
        const dateBlock = document.createElement('div');
        dateBlock.className = 'flex-shrink-0 text-center pr-4 border-r border-gray-700';
        dateBlock.innerHTML = `
            <div class="text-xs font-bold text-gray-400">${monthYear}</div>
            <div class="day-number">${day}</div>
            <div class="text-sm font-light text-gray-400 capitalize mt-1">${dayOfWeek}</div>
        `;
        mainDateCard.appendChild(dateBlock);

        // Contenedor de servicios
        const servicesContainer = document.createElement('div');
        servicesContainer.className = 'flex-1 min-w-0 space-y-2';

        dailyEvents.forEach(event => {
            const serviceItem = document.createElement('div');
            const editClasses = isAuthorized ? 'cursor-pointer hover:bg-white/5' : 'cursor-default';
            serviceItem.className = `service-item py-1 px-2 rounded-md ${editClasses}`;
            serviceItem.setAttribute('data-event-id', event.id);

            serviceItem.innerHTML = `
                <h3 class="text-base font-bold text-white leading-tight break-words">${event.service}</h3>
                <p class="text-sm font-semibold text-amber-400 leading-tight break-words">${event.person}</p>
                ${event.description ? `<p class="text-xs text-gray-400 mt-1 break-words">${event.description}</p>` : ''}
            `;
            servicesContainer.appendChild(serviceItem);
        });

        mainDateCard.appendChild(servicesContainer);

        // Icono de candado
        const lockIcon = document.createElement('div');
        const iconOpacity = isAuthorized ? 'opacity-100' : 'opacity-0';
        lockIcon.className = `absolute top-4 right-4 ${iconOpacity} transition-opacity text-gray-500`;
        lockIcon.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
        `;
        mainDateCard.appendChild(lockIcon);

        // Click handler
        mainDateCard.onclick = (e) => {
            if (!isAuthorized) return;

            const eventIdElement = e.target.closest('[data-event-id]');
            if (eventIdElement) {
                const eventId = eventIdElement.getAttribute('data-event-id');
                const eventToEdit = allEvents.find(ev => ev.id === eventId);
                if (eventToEdit) {
                    openEditModal(eventToEdit);
                }
            }
        };

        scheduleList.appendChild(mainDateCard);
    }
};

// Abrir modal de edición
export const openEditModal = (event = null) => {
    if (!modal || !eventForm) return;

    eventForm.reset();
    deleteButton.classList.add('hidden');
    editingDocId = null;

    const serviceSelect = document.getElementById('serviceName');
    const personSelect = document.getElementById('assignedPerson');

    if (event) {
        document.getElementById('modal-title').textContent = 'Editar Servicio Programado';
        eventForm.serviceDate.value = event.date;
        eventForm.serviceDescription.value = event.description || '';

        if (serviceSelect) serviceSelect.value = event.service || "";
        if (personSelect) personSelect.value = event.person || "";

        editingDocId = event.id;
        deleteButton.classList.remove('hidden');
    } else {
        document.getElementById('modal-title').textContent = 'Agregar Nuevo Servicio';
    }

    modal.classList.remove('hidden');
};

// Cerrar modal
const closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    editingDocId = null;
    eventForm.reset();
};

// Manejar envío de formulario
const handleFormSubmit = async (e) => {
    e.preventDefault();

    const service = document.getElementById('serviceName').value.trim();
    const date = eventForm.serviceDate.value;
    let person = document.getElementById('assignedPerson').value;
    const description = eventForm.serviceDescription.value.trim();

    if (!service || !date || !person) {
        console.error('Faltan campos requeridos.');
        return;
    }

    if (person === "Múltiple") {
        const promptResult = window.prompt("Ingresa los nombres (separados por coma):");
        if (!promptResult || promptResult.trim() === "") return;
        person = promptResult.trim();
    }

    const eventData = {
        service,
        date,
        person,
        description,
        ...(editingDocId ? {} : { createdAt: Timestamp.now() }),
        updatedBy: getUserId(),
    };

    const db = getDb();
    const paths = getCollectionPathsInstance();

    try {
        if (editingDocId) {
            const docRef = doc(db, paths.services, editingDocId);
            await updateDoc(docRef, eventData);
        } else {
            await addDoc(collection(db, paths.services), eventData);
        }
        closeModal();
    } catch (error) {
        console.error("Error al guardar servicio:", error);
        window.alert(`Error: ${error.message}`);
    }
};

// Manejar eliminación
const handleDelete = async () => {
    if (!editingDocId) return;
    if (!window.confirm('¿Eliminar este servicio?')) return;

    const db = getDb();
    const paths = getCollectionPathsInstance();

    try {
        await deleteDoc(doc(db, paths.services, editingDocId));
        closeModal();
    } catch (error) {
        console.error("Error al eliminar servicio:", error);
        window.alert(`Error: ${error.message}`);
    }
};
