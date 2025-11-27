import type { FirebaseConfig, CollectionPaths } from '@/types';

// Configuración de Firebase
export const getAppId = (): string => {
  return import.meta.env.VITE_APP_ID || (window as any).__app_id || 'default-app-id';
};

export const getFirebaseConfig = (): FirebaseConfig => {
  // Intentar primero las variables de entorno
  const envConfig: FirebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  };

  // Si hay configuración en las variables de entorno, usarla
  if (envConfig.apiKey && envConfig.projectId) {
    return envConfig;
  }

  // Fallback a window.__firebase_config
  try {
    return JSON.parse((window as any).__firebase_config || '{}');
  } catch {
    return {};
  }
};

export const getInitialAuthToken = (): string | null => {
  return (window as any).__initial_auth_token || null;
};

export const getCollectionPaths = (appId: string): CollectionPaths => {
  return {
    services: `/artifacts/${appId}/public/data/services-schedule`,
    personnel: `/artifacts/${appId}/public/data/personnel`,
    serviceNames: `/artifacts/${appId}/public/data/service_names`,
  };
};

// Configuración de seguridad
export const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin';
export const STORAGE_KEY = 'dnp_admin_access_v1';

// Datos iniciales
export const DEFAULT_SERVICES = ['Proyección', 'Fotografía', 'Transmisión', 'Tareas'];
export const DEFAULT_PERSONNEL = ['Dani', 'Tomi', 'Bere', 'Brian', 'Bran'];
