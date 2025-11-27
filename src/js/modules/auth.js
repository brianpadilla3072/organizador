import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, setLogLevel, collection, getDocs, addDoc, Timestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { getFirebaseConfig, getInitialAuthToken, getCollectionPaths } from '../config/firebase.js';

let db = null;
let auth = null;
let userId = null;
let collectionPaths = null;

// Inicializar Firebase
export const initFirebase = async () => {
    const firebaseConfig = getFirebaseConfig();

    if (Object.keys(firebaseConfig).length === 0) {
        console.error("Firebase Configuración no encontrada.");
        return { success: false };
    }

    try {
        // Establecer nivel de log
        setLogLevel('debug');

        const app = initializeApp(firebaseConfig);
        db = getFirestore(app);
        auth = getAuth(app);

        const initialAuthToken = getInitialAuthToken();

        if (initialAuthToken) {
            await signInWithCustomToken(auth, initialAuthToken);
        } else {
            await signInAnonymously(auth);
        }

        return new Promise((resolve) => {
            onAuthStateChanged(auth, async (user) => {
                if (user) {
                    userId = user.uid;
                    const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
                    collectionPaths = getCollectionPaths(appId);

                    // Inicializar datos por defecto
                    await initializeDefaultData();

                    resolve({ success: true, userId: user.uid });
                } else {
                    userId = null;
                    resolve({ success: false });
                }
            });
        });
    } catch (error) {
        console.error("Error al inicializar Firebase:", error);
        return { success: false, error };
    }
};

// Inicializar datos por defecto
const initializeDefaultData = async () => {
    if (!db || !collectionPaths) return;

    // Servicios por defecto
    const defaultServices = ["Proyección", "Fotografía", "Transmisión", "Tareas"];
    const servicesColRef = collection(db, collectionPaths.serviceNames);

    try {
        const serviceSnapshot = await getDocs(servicesColRef);
        if (serviceSnapshot.empty) {
            console.log("Poblando nombres de servicio por defecto...");
            for (const name of defaultServices) {
                await addDoc(servicesColRef, {
                    name: name,
                    createdAt: Timestamp.now(),
                    isDefault: true
                });
            }
        }
    } catch (error) {
        console.error("Error al poblar servicios por defecto:", error);
    }

    // Personal por defecto
    const defaultPersonnel = ["Dani", "Tomi", "Bere", "Brian", "Bran"];
    const personnelColRef = collection(db, collectionPaths.personnel);

    try {
        const personnelSnapshot = await getDocs(personnelColRef);
        if (personnelSnapshot.empty) {
            console.log("Poblando personal por defecto...");
            for (const name of defaultPersonnel) {
                await addDoc(personnelColRef, {
                    name: name,
                    createdAt: Timestamp.now(),
                    isDefault: true
                });
            }
        }
    } catch (error) {
        console.error("Error al poblar personal por defecto:", error);
    }
};

// Exportar getters
export const getDb = () => db;
export const getUserId = () => userId;
export const getCollectionPathsInstance = () => collectionPaths;
