## PROYECTO BACKEND II

## Descripción y Temática
Este proyecto es una API desarrollada como parte del Curso de Backend II en Coderhouse. 

La plataforma a trabajar es la GESTION DE OBRAS DE TEATRO y su venta de ticket.

Para 1ra entrega, sólo se incorpora punto de entrada, rutas, controladores y modelos (crequeo de salud, usuarios y eventos).   
En 1ra clase solo vimos que levantara el servicio y no vimos respuestas de los distintos Endpoints habilitados.  Por mi parte al servicio de Salud (Health) le puse que indicara mensajes en la consola por servicio OK o con problemas, pero no incorporé respuesta (no lo vimos en clase 1)


## Tecnologías utilizadas
- Node.js
- Express.js
- MongoDB & Mongoose
- Dotenv (Manejo de variables de entorno)


## Instalación inicial desde Node


npm install dotenv express mongoose


## Para ejecutar

node src/app.js


## Estructura de carpetas

A continuación se detalla la arquitectura de directorios y la responsabilidad de cada módulo dentro de la carpeta `src/`:

```text
src/
├── app.js               # Punto de entrada y configuración/arranque del servidor
├── config/              # Configuraciones globales (base de datos, variables de entorno)
├── routes/              # Definición de rutas y endpoints de la API
├── controllers/         # Controladores (manejo de peticiones HTTP y respuestas)
├── services/            # Lógica y reglas de negocio
├── repositories/        # Patrón Repository (capa de abstracción sobre el acceso a datos)
├── dao/                 # Data Access Object (operaciones directas con la base de datos)
├── models/              # Modelos y esquemas de datos (Mongoose)
├── middlewares/         # Middlewares (autenticación, validación, manejo de errores)
└── utils/               # Funciones auxiliares y utilidades generales


## Enpoints

Chequeo de Salud
    GET /api/health       
    Descripción: Verifica que el servidor esté activo.

Eventos
    GET /api/events
    Descripción: Obtiene el listado de todos los eventos disponibles.

Eventos
    GET /api/users
    Descripción: Obtiene el listado de todos los usuarios.



