// Configuración de Firebase y colecciones
export const getAppId = () => {
    return typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
};

export const getFirebaseConfig = () => {
    return JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');
};

export const getInitialAuthToken = () => {
    return typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
};

export const getCollectionPaths = (appId) => {
    return {
        services: `/artifacts/${appId}/public/data/services-schedule`,
        personnel: `/artifacts/${appId}/public/data/personnel`,
        serviceNames: `/artifacts/${appId}/public/data/service_names`
    };
};

// Configuración de seguridad
export const ADMIN_PASSWORD = "admin"; // ⚠️ CAMBIAR EN PRODUCCIÓN
export const STORAGE_KEY = "dnp_admin_access_v1";
