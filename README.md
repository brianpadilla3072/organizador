# Cronograma de Servicios DNP - React + TypeScript

Aplicación de cronograma mensual de servicios con React, TypeScript y Firebase.

## 🚀 Instalación

```bash
npm install
```

## 💻 Desarrollo

### Opción 1: Desde WSL (Recomendado)

Si estás usando WSL, ejecuta desde una terminal de WSL:

```bash
cd /work/multimedia\ snp
npm run dev
```

### Opción 2: Desde Windows

Si estás en Windows, necesitas acceder al proyecto desde una ruta de Windows (no UNC):

1. Abre una terminal de Windows (CMD o PowerShell)
2. Navega al proyecto usando la ruta de Windows:
   ```cmd
   cd "C:\ruta\al\proyecto"
   npm run dev
   ```

### Opción 3: Mapear unidad de red

Mapea la ruta WSL a una unidad de Windows:

```cmd
net use Z: \\wsl.localhost\Ubuntu-24.04\work\multimedia snp
cd Z:\
npm run dev
```

## 📦 Build para producción

```bash
npm run build
```

## 🌐 Preview de producción

```bash
npm run preview
```

## 📁 Estructura del proyecto

```
src/
├── components/        # Componentes React
│   ├── Layout/       # Header, LockButton
│   ├── Schedule/     # ScheduleList, ScheduleCard, ServiceItem
│   ├── Modals/       # EventModal, PersonnelModal, ServiceModal, AuthModal
│   └── UI/           # Button, LoadingSpinner
├── hooks/            # Hooks personalizados
├── contexts/         # Context API (Firebase, Security)
├── config/           # Configuración
├── types/            # Tipos TypeScript
└── styles/           # Estilos globales
```

## ⚙️ Configuración

- **Contraseña de admin**: Edita `src/config/firebase.ts` línea 17
- **Firebase**: Las variables se cargan automáticamente desde el entorno

## 🔧 Tecnologías

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Firebase
- Context API
