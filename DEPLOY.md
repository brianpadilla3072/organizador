# Despliegue en Vercel

## Pasos para desplegar

### 1. Preparar el repositorio

Asegúrate de que el código esté en un repositorio Git (GitHub, GitLab, o Bitbucket).

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <tu-repo-url>
git push -u origin main
```

### 2. Importar proyecto en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en "Add New..." → "Project"
3. Importa tu repositorio de Git
4. Vercel detectará automáticamente que es un proyecto Vite

### 3. Configurar variables de entorno

En la sección "Environment Variables" de Vercel, agrega las siguientes variables:

#### Requeridas:

```
VITE_ADMIN_PASSWORD=tu_contraseña_segura
VITE_FIREBASE_API_KEY=AIzaSyBC0D2GJoM8iiOuT1d98erdU0rPl6s2oxY
VITE_FIREBASE_AUTH_DOMAIN=multimedia-dnp.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=multimedia-dnp
VITE_FIREBASE_STORAGE_BUCKET=multimedia-dnp.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=342375360206
VITE_FIREBASE_APP_ID=1:342375360206:web:5f0ad3efc2bb680219929f
VITE_FIREBASE_MEASUREMENT_ID=G-NJ75PL4W9K
VITE_APP_ID=multimedia-dnp
```

**IMPORTANTE**: Cambia `VITE_ADMIN_PASSWORD` por una contraseña segura diferente a "admin".

### 4. Deploy

1. Haz clic en "Deploy"
2. Vercel construirá y desplegará tu aplicación automáticamente
3. Una vez completado, tendrás una URL pública (ej: `https://tu-proyecto.vercel.app`)

### 5. Configurar dominio personalizado (Opcional)

1. En el dashboard de Vercel, ve a Settings → Domains
2. Agrega tu dominio personalizado
3. Sigue las instrucciones para configurar los DNS

## Actualizaciones automáticas

Vercel reconstruirá y desplegará automáticamente cada vez que hagas push a la rama principal:

```bash
git add .
git commit -m "Descripción de cambios"
git push
```

## Verificación de Firebase

Asegúrate de que en Firebase Console:

1. ✅ **Authentication** → Anonymous esté habilitado
2. ✅ **Firestore** → Rules permitan lectura/escritura según configurado
3. ✅ Dominio de Vercel esté en la lista de dominios autorizados:
   - Firebase Console → Authentication → Settings → Authorized domains
   - Agrega tu dominio de Vercel: `tu-proyecto.vercel.app`

## Comandos útiles

```bash
# Desarrollo local
npm run dev

# Build de producción (local)
npm run build

# Preview del build
npm run preview

# Inicializar datos de Firebase (solo una vez)
npm run setup
```

## Estructura del proyecto

```
/
├── src/              # Código fuente
├── public/           # Archivos estáticos
├── dist/             # Build de producción (generado)
├── scripts/          # Scripts de utilidad
├── .env              # Variables de entorno (NO subir a Git)
├── .env.example      # Plantilla de variables de entorno
├── vercel.json       # Configuración de Vercel
└── .vercelignore     # Archivos excluidos del deploy
```

## Troubleshooting

### Error: auth/configuration-not-found
- Verifica que Anonymous Authentication esté habilitado en Firebase Console

### Error: Firestore permissions
- Revisa las reglas de Firestore en Firebase Console

### Build falla en Vercel
- Verifica que todas las variables de entorno estén configuradas
- Revisa los logs de build en el dashboard de Vercel

### 404 en rutas
- `vercel.json` debe tener la configuración de rewrites para SPA
