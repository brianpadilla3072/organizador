import { collection, query, onSnapshot, addDoc, Timestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getDb, getUserId, getCollectionPathsInstance } from './auth.js';

let personnelList = [];
let personnelModal, personnelForm, personnelInput, assignedPersonSelect;

// Inicializar referencias DOM
export const initPersonnelDOM = () => {
    personnelModal = document.getElementById('personnel-modal');
    personnelForm = document.getElementById('personnel-form');
    personnelInput = document.getElementById('personnelName');
    assignedPersonSelect = document.getElementById('assignedPerson');

    setupEventListeners();
};

// Configurar event listeners
const setupEventListeners = () => {
    const openPersonnelBtn = document.getElementById('open-personnel-modal-btn');
    if (openPersonnelBtn) {
        // El botón de abrir ya está protegido en main.js con requestAccess
        openPersonnelBtn.onclick = () => {
            openPersonnelModal();
        };
    }

    const closePersonnelBtn = document.getElementById('close-personnel-modal-btn');
    if (closePersonnelBtn) {
        closePersonnelBtn.onclick = closePersonnelModal;
    }

    if (personnelForm) {
        personnelForm.onsubmit = handlePersonnelSubmit;
    }
};

// Abrir modal de personal
const openPersonnelModal = () => {
    if (!personnelModal) return;
    personnelModal.classList.remove('hidden');

    const eventModal = document.getElementById('event-modal');
    if (eventModal) eventModal.classList.add('hidden');

    personnelForm.reset();
};

// Cerrar modal de personal
const closePersonnelModal = () => {
    if (!personnelModal) return;
    personnelModal.classList.add('hidden');

    const eventModal = document.getElementById('event-modal');
    if (eventModal) eventModal.classList.remove('hidden');
};

// Configurar listener de tiempo real
export const setupPersonnelListener = () => {
    const db = getDb();
    const paths = getCollectionPathsInstance();

    if (!db || !paths) return;

    const qPersonnel = query(collection(db, paths.personnel));

    onSnapshot(qPersonnel, (querySnapshot) => {
        personnelList = [];
        querySnapshot.forEach((docSnap) => {
            personnelList.push({ id: docSnap.id, ...docSnap.data() });
        });
        personnelList.sort((a, b) => a.name.localeCompare(b.name));
        renderPersonnelDropdown();
    }, (error) => {
        console.error("Error al escuchar personal:", error);
    });
};

// Renderizar dropdown de personal
export const renderPersonnelDropdown = () => {
    if (!assignedPersonSelect) return;

    assignedPersonSelect.innerHTML = '<option value="" disabled selected>Selecciona una persona...</option>';

    if (personnelList.length > 0) {
        assignedPersonSelect.innerHTML += '<option value="Múltiple">Múltiple (Ingresar manualmente)</option>';
        personnelList.forEach(person => {
            const option = document.createElement('option');
            option.value = person.name;
            option.textContent = person.name;
            assignedPersonSelect.appendChild(option);
        });
    } else {
        assignedPersonSelect.innerHTML = '<option value="" disabled selected>Añade personal con el botón +</option>';
    }
};

// Manejar envío de formulario
const handlePersonnelSubmit = async (e) => {
    e.preventDefault();

    const personName = personnelInput.value.trim();
    if (!personName) return;

    if (personnelList.some(p => p.name.toUpperCase() === personName.toUpperCase())) {
        window.alert(`"${personName}" ya existe.`);
        return;
    }

    const db = getDb();
    const paths = getCollectionPathsInstance();

    try {
        await addDoc(collection(db, paths.personnel), {
            name: personName,
            createdAt: Timestamp.now(),
            createdBy: getUserId(),
        });
        closePersonnelModal();
        personnelInput.value = '';
    } catch (error) {
        console.error("Error al agregar personal:", error);
        window.alert(`Error: ${error.message}`);
    }
};

// Exportar para uso en módulo de seguridad
export const openPersonnelModalWithAccess = openPersonnelModal;
