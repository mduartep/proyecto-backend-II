# 🎭 TeatroNow API - Plataforma de Gestión de Espectáculos y Tickets


Bienvenido a la versión final de la **API TeatroNow**, un sistema backend profesional diseñado para la gestión de obras de teatro, clasificación por categorías, control de inscripciones con venta de tickets, roles de acceso contextuales, documentación interactiva y envío asíncrono de notificaciones por correo electrónico.

Este proyecto ha sido consolidado bajo una **arquitectura de software desacoplada por capas** y patrones de diseño para el curso Programación Backend II de Coderhouse.



## 🏗️ Arquitectura de Software por Capas

La API implementa un diseño estrictamente desacoplado donde cada componente tiene una responsabilidad única y aislada. Esto garantiza que el sistema sea modular y robusto, facilitando futuros cambios en el framework web o en la base de datos.

```text
src/
├── app.js                      # Punto de entrada y configuración/arranque del servidor
├── config/                     # Configuraciones globales (base de datos, Passport, Nodemailer, variables de entorno)
│   ├── database.js             # Conexión a base de datos
│   ├── mailer.config.js        # Transporter de Nodemailer
│   └── passport.config.js      # Estrategias centralizadas de Passport
├── controllers/                # Controladores (manejo de peticiones HTTP y respuestas)
│   ├── health.controller.js    # Controlador de salud
│   ├── sessions.controller.js  # Controlador de sesiones
│   ├── events.controller.js    # Controlador de eventos
│   ├── tickets.controller.js   # Controlador de tickets
│   └── category.controller.js  # Controlador de categorias
├── dao/                        # Métodos e interacciones directas con la base de datos (DAOs)
│   ├── health.dao.js           # DAO de salud
│   ├── user.dao.js             # DAO de usuarios
│   ├── event.dao.js            # DAO de eventos
│   ├── ticket.dao.js           # DAO de tickets
│   └── category.dao.js         # DAO de categorias
├── dto/                        # Clases de transformación para respuestas (DTOs)
│   ├── user.dto.js             # DTO de usuarios
│   ├── event.dto.js            # DTO de eventos
│   ├── ticket.dto.js           # DTO de tickets
│   └── category.dto.js         # DTO de categorias
├── middlewares/                # Middlewares (autenticación, validación, manejo de errores)
│   ├── auth.middleware.js      # middleware para validar autenticacion
│   ├── authorize.middleware.js # middleware de autorización de roles
│   └── error.middleware.js     # middleware para el manejo de errores
├── models/                     # Definición de Schemas y Modelos de base datos
│   ├── user.model.js           # Modelo de usuarios
│   ├── event.model.js          # Modelo de eventos
│   ├── ticket.model.js         # Modelo de tickets
│   └── category.model.js       # Modelo de categorias
├── repositories/               # Capa de abstracción sobre el acceso a datos. Capa entre los Servicios y DAOs 
│   ├── health.repository.js    # Repositorio de salud
│   ├── user.repository.js      # Repositorio de usuarios
│   ├── event.repository.js     # Repositorio de eventos
│   ├── ticket.repository.js    # Repositorio de tickets
│   └── category.repository.js  # Repositorio de categorias
├── routes/                     # Enrutadores que asocian endpoints con middlewares y controladores
│   ├── health.router.js        # ruta de salud
│   ├── sessions.router.js      # ruta de sesiones
│   ├── events.router.js        # ruta de eventos
│   ├── tickets.router.js       # ruta de tickets
│   └── category.router.js      # ruta de categorias
├── services/                   # Lógica de negocio y validaciones transaccionales
│   ├── health.service.js       # servicio de chequeo de salud de la API
│   ├── session.service.js      # servicio (capa de negocios) de sesiones de usuarios
│   ├── event.service.js        # servicio (capa de negocios) de sesiones de eventos
│   ├── ticket.service.js       # servicio (capa de negocios) de sesiones de tickets
│   └── category.service.js     # servicio (capa de negocios) de sesiones de categorias
└── utils/                      # Funciones auxiliares y utilidades generales
│   ├── hash.js                 # utilitario para hash
│   ├── jwt.js                  # utilitario para manejo de tokens
│   ├── utils.js                # funciones generales
```


## 🔒 Matriz de Permisos (Roles)

La API implementa un control de acceso basado en roles combinado con políticas de propiedad de recursos para garantizar la seguridad de los endpoints.


| Endpoint |  Método | User | Organizer | Admin | Descripción | 
| ------ | ------  | ------ | ------ | ------ | ------ |
|/api/health|GET|✅|✅|✅|Comprobar la salud del sistema
|/api/sessions/register|POST|✅|✅|✅|Registro de usuarios
|/api/sessions/login|POST|✅|✅|✅|Inicio de sesión
|/api/sessions/current|GET|✅|✅|✅|Obtiene usuario logueado
|/api/sessions/logout|POST|✅|✅|✅|Cierra la sesiónn del navegador.
|/api/categories|GET|✅|✅|✅|Ver categorías de obras
|/api/categories|POST|❌|❌|✅|Crear categoría de obra
|/api/categories|PUT|❌|❌|✅|Modificar categoría
|/api/events|GET|✅|✅|✅|Ver listado de obras
|/api/events|POST|❌|✅|✅|Crear obra teatral (Asigna el creador como organizer)
|/api/events/:id|GET|✅|✅|✅|Ver una obra teatral específica por su ID
|/api/events/:id|PUT|❌|👑 (Solo propio)|✅|Modifica información de un espectáculo
|/api/events/:id|PATCH|❌|👑 (Solo propio)|✅|Cancela un espectáculo.
|/api/events/:eid/tickets|POST|✅|✅|✅|Compra de tickets para un espectáculo
|/api/tickets/my-tickets|GET|✅|✅|✅|Ver tickets comprados por el usuario
|/api/tickets/:tid/cancel|PATCH|👑 (Solo propio)|👑 (Solo propio)|✅|Cancela un ticket (libera cupo)


## 🛠️ Instalación, Configuración y Arranque

### Requisitos Previos
    Node.js (versión 18.x o superior)
    MongoDB (Instancia local o una base de datos activa en MongoDB)

### Paso 1: Clonar el repositorio e instalar dependencias
    git clone https://github.com/mduartep/proyecto-backend-II.git
    cd proyecto-backend-II
    npm install
### Paso 2: Configurar las variables de entorno
    Crea un archivo llamado .env en la raíz del proyecto. Toma como referencia el archivo .env.example incluido en este proyecto.

    ⚠️ IMPORTANTE: El archivo .env contiene información de credenciales críticas y jamás debe subirse a GitHub. El archivo .gitignore configurado se encarga de excluirlo de forma automática.
### Paso 3: Ejecutar la aplicación
    Modo de Desarrollo (con recarga automática mediante nodemon):
        npm run dev
    Modo de Producción (arranque clásico):
        npm start


## 📖 Documentación Interactiva de la API con Swagger
La API cuenta con una especificación interactiva completa bajo el estándar de OpenAPI 3.0.0. Esta documentación te permite explorar la totalidad de las rutas de manera visual e interactiva sin necesidad de importar colecciones externas en Postman.

Con el servidor local en ejecución, ingresa en tu navegador al link: http://localhost:3000/api-docs

Para probar endpoints protegidos, primero dirígete al endpoint de /sessions/login, presiona "Try it out", ingresa credenciales de prueba válidas y presiona "Execute".

El navegador guardará la cookie segura currentUser. De forma automática, todos los endpoints protegidos por autenticación quedarán habilitados para que los pruebes en la misma pantalla usando el botón "Try it out" y luego "Execute".


