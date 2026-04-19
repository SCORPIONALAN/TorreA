# torreA — Arquitectos

Aplicación web para la consultora de arquitectos **torreA**.

## Estructura

```
├── client/          # React + Tailwind (Vite)
├── server/          # Express API + SQLite
└── README.md
```

## Requisitos

- Node.js 18+

## Instalación

```bash
# Instalar dependencias del cliente
cd client
npm install

# Instalar dependencias del servidor
cd ../server
npm install
```

## Ejecución

```bash
# Terminal 1 — Backend (puerto 4000)
cd server
npm run dev

# Terminal 2 — Frontend (puerto 5173)
cd client
npm run dev
```

## Admin

Accede a `/admin` con las credenciales configuradas en `server/.env`:
- Usuario: `admin`
- Contraseña: `admin123`

## Correo de contacto

Configura las variables SMTP en `server/.env` para habilitar el envío de correos desde el formulario de contacto.
