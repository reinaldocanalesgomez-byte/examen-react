# Examen – Programación de Componentes

Aplicación web desarrollada con **React**, **Firebase** y **Bootstrap**, desplegada en Netlify y empaquetada como APK con **Apache Cordova**.

## Alumno
- Reinaldo Canales


**Asignatura:** Programación de Componentes
**Docente:** Mauricio Saavedra


## Enlaces
- **Repositorio:** <https://github.com/tu-usuario/tu-repo>
- **Sitio publicado:** <https://tu-sitio.netlify.app>

## Descripción
La aplicación incluye:
- **Ejercicio 1:** tienda de productos con carrito. Un componente padre (de clase) maneja el estado y los hijos le comunican eventos mediante props y callbacks.
- **Ejercicio 2:** formulario de contacto validado con `simple-react-validator` que guarda sus datos en **Firestore**.
- **Ejercicio 3:** estilos con **Bootstrap**, registro e inicio de sesión con **Firebase Authentication**, subida de imágenes a **Firebase Storage** y exportación a **APK** con Cordova.

## Tecnologías
| Tecnología | Uso |
|---|---|
| React 18 + Vite | Interfaz y herramienta de compilación |
| React Router 6 (HashRouter) | Rutas con y sin parámetros |
| simple-react-validator | Validación del formulario |
| Firebase (Firestore, Auth, Storage) | Base de datos, usuarios y archivos |
| Bootstrap 5 | Estilos y diseño responsivo |
| Apache Cordova | Generación del APK |

## Estructura del proyecto
```
src/
├── main.jsx            # Punto de entrada (HashRouter + Bootstrap)
├── App.jsx             # Rutas y sesión de usuario
├── firebase.js         # Configuración de Firebase
├── data/productos.js   # Datos de ejemplo
├── components/         # Navbar, Footer, ListaProductos (padre), ProductoItem (hijo), Carrito
└── pages/              # Home, ProductoDetalle, Formulario, Login, Perfil, NotFound
```

## Rutas
| Ruta | Descripción |
|---|---|
| `/` | Tienda (Ejercicio 1) |
| `/producto/:id` | Detalle de producto (ruta con parámetro) |
| `/formulario` | Formulario de contacto (Ejercicio 2) |
| `/login` | Registro e inicio de sesión |
| `/perfil` | Subida de imágenes (ruta protegida) |

## Requisitos
- [Node.js](https://nodejs.org) 20 o superior
- Un proyecto de Firebase

## Instalación y ejecución
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera la carpeta dist/
```

## Configuración de Firebase
1. En [console.firebase.google.com](https://console.firebase.google.com) crea un proyecto y registra una **app web**.
2. Crea en la raíz del proyecto un archivo llamado `.env` (usa `.env.example` como guía) con los valores de `firebaseConfig`, **sin comillas ni espacios**:
   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   ```
3. Activa los servicios:
   - **Firestore Database**. La base de este proyecto se llama `examen`.
   - **Authentication** → método *Correo electrónico/contraseña*.
   - **Storage** (requiere el plan Blaze de Firebase).
4. Reglas de seguridad.

**Firestore:**
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contactos/{doc} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

**Storage:**
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /perfiles/{uid}/{allPaths=**} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if request.auth != null && request.auth.uid == uid
                   && request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
  }
}
```

> El archivo `.env`  (está en `.gitignore`).





## Notas
- La aplicación usa `HashRouter` (URLs con `#/`), necesario para que funcione dentro del APK.
- El paquete de validación es `simple-react-validator`.