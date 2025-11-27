const admin = require('firebase-admin');
const path = require('path');

// Cargar la clave de servicio
const serviceAccount = require(path.join(__dirname, '..', 'multimedia-dnp-firebase-adminsdk-fbsvc-4a55438099.json'));

// Configuración
const APP_ID = 'multimedia-dnp';
const DEFAULT_SERVICES = ['Proyección', 'Fotografía', 'Transmisión', 'Tareas'];
const DEFAULT_PERSONNEL = ['Dani', 'Tomi', 'Bere', 'Brian', 'Bran'];

// Inicializar Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: serviceAccount.project_id
});

const db = admin.firestore();

async function setupFirestore() {
  console.log('🔧 Iniciando configuración de Firestore...\n');

  try {
    // 1. Crear colección de nombres de servicios
    console.log('📝 Creando nombres de servicios...');
    const serviceNamesRef = db.collection(`artifacts/${APP_ID}/public/data/service_names`);

    for (const name of DEFAULT_SERVICES) {
      await serviceNamesRef.add({
        name,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        isDefault: true
      });
      console.log(`   ✓ Agregado: ${name}`);
    }

    // 2. Crear colección de personal
    console.log('\n👥 Creando personal...');
    const personnelRef = db.collection(`artifacts/${APP_ID}/public/data/personnel`);

    for (const name of DEFAULT_PERSONNEL) {
      await personnelRef.add({
        name,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        isDefault: true
      });
      console.log(`   ✓ Agregado: ${name}`);
    }

    // 3. Verificar colecciones
    console.log('\n🔍 Verificando colecciones...');
    const servicesSnapshot = await serviceNamesRef.get();
    const personnelSnapshot = await personnelRef.get();

    console.log(`   ✓ Servicios: ${servicesSnapshot.size} documentos`);
    console.log(`   ✓ Personal: ${personnelSnapshot.size} documentos`);

    console.log('\n✅ Configuración completada exitosamente!');
    console.log('\n📋 Rutas de colecciones:');
    console.log(`   • Servicios: artifacts/${APP_ID}/public/data/services-schedule`);
    console.log(`   • Personal: artifacts/${APP_ID}/public/data/personnel`);
    console.log(`   • Nombres: artifacts/${APP_ID}/public/data/service_names`);

  } catch (error) {
    console.error('❌ Error durante la configuración:', error);
    process.exit(1);
  } finally {
    // Cerrar la conexión
    await admin.app().delete();
  }
}

// Ejecutar
setupFirestore();
