import { ADMIN_PASSWORD, STORAGE_KEY } from '../config/firebase.js';

// Estado de autorización
let isAuthorized = localStorage.getItem(STORAGE_KEY) === 'true';
let pendingAction = null;

// Referencias DOM
let authModal, authForm, authInput, authError, lockStatusBtn, addEventBtn;

// Inicializar referencias DOM
export const initSecurityDOM = () => {
    authModal = document.getElementById('auth-modal');
    authForm = document.getElementById('auth-form');
    authInput = document.getElementById('auth-password');
    authError = document.getElementById('auth-error');
    lockStatusBtn = document.getElementById('lock-status-btn');
    addEventBtn = document.getElementById('add-event-btn');

    setupEventListeners();
    updateLockIcon();
};

// Configurar event listeners
const setupEventListeners = () => {
    if (lockStatusBtn) {
        lockStatusBtn.onclick = handleLockButtonClick;
    }

    if (authForm) {
        authForm.onsubmit = handleAuthSubmit;
    }

    const closeAuthBtn = document.getElementById('close-auth-modal-btn');
    if (closeAuthBtn) {
        closeAuthBtn.onclick = closeAuthModal;
    }
};

// Verificar acceso antes de acciones críticas
export const requestAccess = (callback) => {
    if (isAuthorized) {
        callback();
    } else {
        pendingAction = callback;
        openAuthModal();
    }
};

// Actualizar icono de candado
export const updateLockIcon = () => {
    if (!lockStatusBtn || !addEventBtn) return;

    if (isAuthorized) {
        lockStatusBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
            </svg>`;
        lockStatusBtn.title = "Sesión de Admin Activa (Clic para Cerrar)";
        addEventBtn.classList.remove('hidden');
    } else {
        lockStatusBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600 hover:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>`;
        lockStatusBtn.title = "Modo Lectura (Clic para ingresar)";
        addEventBtn.classList.add('hidden');
    }
};

// Abrir modal de autenticación
const openAuthModal = () => {
    if (!authModal) return;
    authModal.classList.remove('hidden');
    authInput.value = '';
    authError.classList.add('hidden');
    authInput.focus();
};

// Cerrar modal de autenticación
const closeAuthModal = () => {
    if (!authModal) return;
    authModal.classList.add('hidden');
    pendingAction = null;
};

// Manejar clic en botón de candado
const handleLockButtonClick = () => {
    if (isAuthorized) {
        if (window.confirm("¿Quieres cerrar la sesión de administrador en este dispositivo?")) {
            isAuthorized = false;
            localStorage.removeItem(STORAGE_KEY);
            updateLockIcon();
            // Notificar cambio al módulo de cronograma
            window.dispatchEvent(new CustomEvent('authStateChanged', { detail: { isAuthorized } }));
        }
    } else {
        openAuthModal();
    }
};

// Manejar envío de formulario de autenticación
const handleAuthSubmit = (e) => {
    e.preventDefault();
    const inputPassword = authInput.value;

    if (inputPassword === ADMIN_PASSWORD) {
        isAuthorized = true;
        localStorage.setItem(STORAGE_KEY, 'true');
        updateLockIcon();
        authModal.classList.add('hidden');

        // Notificar cambio al módulo de cronograma
        window.dispatchEvent(new CustomEvent('authStateChanged', { detail: { isAuthorized } }));

        if (pendingAction) {
            pendingAction();
            pendingAction = null;
        }
    } else {
        authError.classList.remove('hidden');
        authInput.classList.add('shake');
        setTimeout(() => authInput.classList.remove('shake'), 820);
        authInput.value = '';
        authInput.focus();
    }
};

// Obtener estado de autorización
export const getAuthStatus = () => isAuthorized;
