# PROYECTO BACKEND II

## Descripción y Temática
Este proyecto es una API desarrollada como parte del Curso de Backend II en Coderhouse. 

La plataforma a trabajar es la GESTION DE OBRAS DE TEATRO y su venta de ticket.

## Entrega 1
Para 1ra entrega, sólo se incorpora punto de entrada, rutas, controladores y modelos (crequeo de salud, usuarios y eventos).   
En 1ra clase solo vimos que levantara el servicio y no vimos respuestas de los distintos Endpoints habilitados.  Por mi parte al servicio de Salud (Health) le puse que indicara mensajes en la consola por servicio OK o con problemas, pero no incorporé respuesta (no lo vimos en clase 1)


### Tecnologías utilizadas
- Node.js
- Express.js
- MongoDB & Mongoose
- Dotenv (Manejo de variables de entorno)


### Instalación inicial desde Node

Para primera entrega
   npm install dotenv express mongoose

Para segunda entrega 
   npm install bcrypt

### Para ejecutar

node src/app.js


### Estructura de carpetas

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
```

### Enpoints

Chequeo de Salud
    GET /api/health       
    Descripción: Verifica que el servidor esté activo.

Eventos
    GET /api/events
    Descripción: Obtiene el listado de todos los eventos disponibles.

Eventos
    GET /api/users
    Descripción: Obtiene el listado de todos los usuarios.



## Entrega 2

Para 2da entrega, se completan datos del usuario (first_name y last_name). En email se agrega regla de validar formato de email
Se usa Bcrypt para hashear la password del usuario y se crea ruta sessions/register para registrar un nuevo usuario
Previo a guardar el usuario, se validan campos obligatorios, que password tenga un largo igual o mayor a 8
Se crea session.service para validaciones de negocio de los datos de la sesion
La respuesta cuando se cree el usuario no incluye la password

### Tecnologías utilizadas (completa)
- Node.js
- Express.js
- MongoDB & Mongoose
- Dotenv (Manejo de variables de entorno)
- Bcrypt


### Instalación de componentes

Para esta entrega 
   npm install bcrypt


### Para probar

Para probar usando Postman

#### Caso 1:
    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/register
    Body (json)
            {
                "first_name": "Ana",
                "last_name": "Pérez",
                "email": "ana@mail.com",
                "password": "Secreta123"
            }

Respuesta esperada:
    codigo:  201
    Json de respuesta:
    {
        "status": "success",
        "payload": {
            "id": "123a...",
            "first_name": "Ana",
            "last_name": "Pérez",
            "email": "ana@mail.com",
            "role": "user"
        }
    }

#### Caso 2:

    Si ya se ejecutó el caso 1, y se vuelve a gatillar el Postman

Respuesta esperada:
    codigo:  409
    Json de respuesta:
    {
        "status": "error",
        "error": "El email ya está registrado"
    }

#### Caso 3
    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/register
    Body (json)
            {
                "first_name": "Ana",
                "email": "ana@mail.com",
                "password": "Secreta123"
            }

Respuesta esperada:
    codigo:  400
    Json de respuesta:
    {
        "status": "error",
        "error": "Faltan campos obligatorios"
    }




## Entrega 3

Para la pre-entrega3, se implementa el inicio de sesion (login) a través del uso de token (JWT) y creación de cookie.
Para login se validará previamente que token sea válido
Se separan funciones que estaban incluidas en utils.js en componentes específicas para jwt y hash


### Tecnologías utilizadas (completa)
- Node.js
- Express.js
- MongoDB & Mongoose
- Dotenv (Manejo de variables de entorno)
- Bcrypt
- jsonwebtoken (JWT)
- cookie-parser


### Instalación de componentes

Para esta entrega 
   npm install jsonwebtoken cookie-parser

## Rutas implementadas en esta entrega

    Login — POST /api/sessions/login
    Current User — GET /api/sessions/current
    Logout — POST /api/sessions/logout


### Para probar

Para probar usando Postman

#### Caso 1:
    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/login
    Body (json)
            {
                "email": "ana@mail.com",
                "password": "Secreta123"
            }

Respuesta esperada:
    codigo:  201
    Json de respuesta:
    {
        "status": "success",
        "message": "Login exitoso",
        "token": "eyJ..."
    }

    revisar las cookies en postman y ahi está la cookie currentUser


#### Caso 2:
    Metodo:  GET
    URL:     http://localhost:3000/api/sessions/current
 

Respuesta esperada:
    si no se ha hecho login previamente
    {
        "status": "error",
        "message": "No autenticado"
    }

    si ya se hizo login previamente
    {
        "status": "success",
        "payload": {
            "id": "6a6...",
            "email": "ana@mail.com",
            "role": "user",
        }
    }


#### Caso 3:
    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/logout
 

Respuesta esperada:
    {
        "status": "success",
        "message": "Sesión cerrada"
    }

    revisar las cookies en postman.  Ya no debería estar la cookie currentUser
    si se gatilla nuevamente /api/sessions/current la respuesta debe ser "No autenticado"


#### Caso 4:
    Si en postman se cambia el email o password de la persona registrada y se gatilla /api/sessions/login

Respuesta esperada:
    {
        "status": "error",
        "message": "Credenciales inválidas"
    }



## Entrega 4

En pre-entrega 4 no se incorporan nuevas rutas, sino que se modifica la forma de autenticación o validación utilizando Passport.
se crea passport.config donde se incorporan estategias locales para register, login y current, de esta forma se traspasan las validaciones desde los middlewares hacia estas estrategias con passport

### Tecnologías utilizadas (completa)
- Node.js
- Express.js
- MongoDB & Mongoose
- Dotenv (Manejo de variables de entorno)
- Bcrypt
- jsonwebtoken (JWT)
- cookie-parser
- passport
- passport-local
- passport-jwt


### Instalación de componentes

    npm install passport passport-local passport-jwt

### Para probar

Para probar usando Postman

#### Caso 1:
    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/register
    Body (json)
            {
                "first_name": "Ana",
                "last_name": "Pérez",
                "email": "ana@mail.com",
                "password": "Secreta123"
            }

    Acá la respuesta esperada era 'Ya existe un usuario registrado con ese email' pero no he descubierto porque me retorna "Unauthorized"

#### Caso 2:
    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/register
    Body (json)
            {
                "first_name": "Marcelo",
                "last_name": "Duarte",
                "email": "marcelo@mail.com",
                "password": "ClaveSecreta123"
            }

    Respuesta esperada:
    {
        "status": "success",
        "message": "Usuario registrado correctamente",
        "payload": {
            "id": "6a6...",
            "first_name": "Marcelo",
            "last_name": "Duarte",
            "email": "marcelo@mail.com",
            "role": "user"
        }
    }

#### Caso 3:
    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/login
    Body (json)
            {
                "email": "marcelo@mail.com",
                "password": "ClaveSecreta123"
            }

Respuesta esperada:
    codigo:  201
    Json de respuesta:
    {
        "status": "success",
        "message": "Login exitoso"
    }

    revisar las cookies en postman y ahi está la cookie currentUser


#### Caso 4:
    Metodo:  GET
    URL:     http://localhost:3000/api/sessions/current
 

Respuesta esperada:

    si ya se hizo login previamente
    {
        "status": "success",
        "payload": {
            "id": "6a6...",
            "email": "marcelo@mail.com",
            "role": "user"
        }
    }

    Si no se ha hecho login previamente me aparece "Unauthorized".  No he logrado que me aparezca mensaje "Usuario no autenticado"


#### Caso 4:
    Si en postman se cambia el email o password de la persona registrada y se gatilla /api/sessions/login

Respuesta esperada:
    {
        "status": "error",
        "message": "Credenciales inválidas"
    }

    me aparece "Unauthorized".  No he logrado que me aparezca mensaje "Usuario no autenticado"
