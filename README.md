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



## Entrega 5

En pre-entrega 5 se implementa un control sobre las acciones que pueden realizar los usuarios en los eventos de acuerdo a su rol
Se implementa respuestas de error 401 (usuario no autenticado) y 403 (usuario sin permisos)
Se incorporan middlewares para validar la autenticación y para revisar la autorización de los usuarios de acuerdo al rol que tienen


### Matriz de Permisos (Roles)

| Acción | `user` | `organizer` | `admin` |
| ------ | ------ | ------ | ------ |
| Consultar eventos publicados | Si | Si | Si |
| Crear eventos |   | Si | Si |
| Modificar eventos propios |   | Si | Si |
| Modificar cualquier evento |   |   | Si |


### Para probar

Se edita base datos para 3 usuarios (uno como admin y dos como organizer)

    id: 6a6c251b96644cca13e6e708
    first_name: "Ana"
    last_name: "Pérez"
    email: "ana@mail.com"
    role: "user"

    id: 6a6e5476f533df3beb8d7c31
    first_name: "Marcelo"
    last_name: "Duarte"
    email: "marcelo@mail.com"
    role: "admin"

    id: 6a6e5b2e480565606a0df6ac
    first_name: "Patricio"
    last_name: "Pino"
    email: "patricio@mail.com"
    role: "organizer"

    _id: 6a6eba9efd9940335d653bcc
    first_name: "Jose"
    last_name: "Duarte"
    email: "jose@mail.com"
    role: "organizer"

#### Caso 1:
    En postman se elimina cookie

    Metodo:  GET
    URL:     http://localhost:3000/api/sessions/current

    Respuesta esperada:
    cotigo HTTP 401 Unauthorized 

    Se ejecuta login para usuario con rol "user"

    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/login
    Body (json)
    {
        "email": "ana@mail.com",
        "password": "Secreta123"
    }

    Respuesta esperada:
    {
        "status": "success",
        "message": "Login correcto"
    }

    se ejecuta /api/events

    Metodo:  POST
    URL:     http://localhost:3000/api/events
    Body (json)
    {
        "name": "El Padrino",
        "date": "2026-08-20T22:30:00Z",
        "place": "Ahumada 123",
        "price": 12345,
        "capacity": 200,
        "status": true
    }

    Respuesta esperada:   403 Forbidden

    {
        "status": "error",
        "message": "No tiene permisos para realizar esta acción"
    }


#### Caso 2:
    Se ejecuta login para usuario con rol "organizer"

    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/login
    Body (json)
    {
        "email": "patricio@mail.com",
        "password": "SecretaClave123"
    }

    Respuesta esperada:
    {
        "status": "success",
        "message": "Login correcto"
    }

    se ejecuta /api/events

    Metodo:  POST
    URL:     http://localhost:3000/api/events
    Body (json)
    {
        "name": "El Padrino",
        "date": "2026-08-20T22:30:00Z",
        "place": "Ahumada 123",
        "price": 12345,
        "capacity": 200,
        "status": true
    }

    Respuesta esperada:   201  Created

    {
        "status": "success",
        "payload": {
            "name": "El Padrino",
            "date": "2026-08-20T22:30:00.000Z",
            "place": "Ahumada 123",
            "price": 12345,
            "capacity": 200,
            "organizer": "6a6e5b2e480565606a0df6ac",
            "status": true,
            "_id": "6a6eb5174983a00177b47601",
            "__v": 0
        }
    }

    hacer login con otro usuario que tenga rol organizer (jose@mail.com) para intentar modificar evento que creo el otro organizer

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6eb5174983a00177b47601
    Body (json)
    {
        "name": "El Padrino",
        "date": "2026-08-20T22:30:00Z",
        "place": "Ahumada 000",
        "price": 12345,
        "capacity": 200,
        "status": true
    }

    Respuesta esperada:  403  Forbidden
    {
        "status": "error",
        "message": "No tiene permiso para modificar un evento que no creo"
    }

#### Caso 3:
    Se ejecuta login para usuario con rol "admin"

    Metodo:  POST
    URL:     http://localhost:3000/api/sessions/login
    Body (json)
    {
        "email": "marcelo@mail.com",
        "password": "ClaveSecretaClave"
    }

    Respuesta esperada:
    {
        "status": "success",
        "message": "Login correcto"
    }

    se ejecuta modificacion de evento

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6eb5174983a00177b47601
    Body (json)
    {
        "name": "El Padrino",
        "date": "2026-08-20T22:30:00Z",
        "place": "Ahumada 000",
        "price": 12345,
        "capacity": 200,
        "status": true
    }

    Respuesta esperada:  200 OK
    {
        "status": "success",
        "payload": {
            "_id": "6a6eb5174983a00177b47601",
            "name": "El Padrino",
            "date": "2026-08-20T22:30:00.000Z",
            "place": "Ahumada 000",
            "price": 12345,
            "capacity": 200,
            "organizer": "6a6e5b2e480565606a0df6ac",
            "status": true,
            "__v": 0
        }
    }




## Entrega 6

En pre-entrega 6 se trabaja para traspasar la logica de negocio a los servicios
Se agrega DAO para las operaciones con la base datos 



### Estructura de carpetas

A continuación se detalla la arquitectura de directorios:

```text
src/
├── app.js               # Punto de entrada y configuración/arranque del servidor
├── config/              # Configuraciones globales (base de datos, variables de entorno)
├── controllers/         # Controladores (manejo de peticiones HTTP y respuestas)
├── dao/                 # Data Access Object (operaciones directas con la base de datos)
├── dto/                 # Data Transfer Object (estructuras para entregas)
├── middlewares/         # Middlewares (autenticación, validación, manejo de errores)
├── models/              # Modelos y esquemas de datos (Mongoose)
├── repositories/        # Patrón Repository (capa de abstracción sobre el acceso a datos)
├── routes/              # Definición de rutas y endpoints de la API
├── services/            # Lógica y reglas de negocio
└── utils/               # Funciones auxiliares y utilidades generales
```

## Endpoints Principales y Filtros de Búsqueda

### Autenticación (/api/sessions)
* `POST /register`: Registro de usuario (Hashea contraseña con bcrypt).
* `POST /login`: Inicio de sesión (Devuelve JWT en cookie).
* `GET /current`: Devuelve los datos del usuario logueado actualmente.
* `POST /logout`: Cierra la sesión (elimina la cookie).

### Eventos (/api/events)
* `GET /`: Listado público de obras de teatro.
* `GET /:id`: Detalle de una obra.
* `POST /`: Creación de obra (Requiere rol `organizer` o `admin`).
* `PUT /:id`: Modificación de obra (Solo creador o `admin`).
* `PATCH /:id/status`: Cancelación de obra (Solo creador o `admin`).

**Filtros, Paginación y Ordenamiento:**
El endpoint `GET /api/events` permite consultas a través de *query params* . El listado de respuesta incluye meta-datos de paginación (`data`, `page`, `limit`, `total`, `totalPages`).
* **Filtros soportados:** `status`, `category`, `location`, `dateFrom`, `dateTo` .
* **Paginación:** `page`, `limit`.
* **Ordenamiento:** `sort` (ej. `sort=date`).

**Ejemplo de uso de filtros:**

`GET /api/events?status=published&category=comedia&page=1&limit=5&sort=date`



### Para probar

base datos de usuarios

    id: 6a6c251b96644cca13e6e708
    first_name: "Ana"
    last_name: "Pérez"
    email: "ana@mail.com"
    role: "user"

    id: 6a6e5476f533df3beb8d7c31
    first_name: "Marcelo"
    last_name: "Duarte"
    email: "marcelo@mail.com"
    role: "admin"

    id: 6a6e5b2e480565606a0df6ac
    first_name: "Patricio"
    last_name: "Pino"
    email: "patricio@mail.com"
    role: "organizer"

    _id: 6a6eba9efd9940335d653bcc
    first_name: "Jose"
    last_name: "Duarte"
    email: "jose@mail.com"
    role: "organizer"

#### Caso 1:
    En postman sin haber hecho login

    Metodo:  GET
    URL:     http://localhost:3000/api/events

    Respuesta esperada:
    cotigo HTTP 200 OK

    Respuesta esperada:   Todas las obras de Teatro
    {
        "status": "success",
        "data": [
            {
                "_id": "6a6f9bbbcdedc19b07ba92bd",
                "title": "La mala clase",
                "descripcion": "Ficción sobre un grupo de escolares y su profesora momentos antes de la licenciatura.",
                "category": "Drama / Contemporánea",
                "date": "2026-09-01T19:30:00.000Z",
                "location": "Teatro UC, Jorge Washington 26, Ñuñoa",
                "capacity": 150,
                "price": 12000,
                "status": "published",
                "organizer": "6a6eba9efd9940335d653bcc",
                "__v": 0
            },
            {
                "_id": "6a6f9c3bcdedc19b07ba92be",
                "title": "Empieza con D",
                "descripcion": "Montaje de temporada con funciones de jueves a sábado",
                "category": "Comedia / Drama",
                "date": "2026-09-05T20:00:00.000Z",
                "location": "Teatro Mori Vitacura, Av. Vitacura 3401, Vitacura",
                "capacity": 120,
                "price": 15000,
                "status": "published",
                "organizer": "6a6eba9efd9940335d653bcc",
                "__v": 0
            },
            {
                "_id": "6a6f9cb6cdedc19b07ba92bf",
                "title": "La contadora de películas",
                "descripcion": "Adaptación basada en la novela de Hernán Rivera Letelier.",
                "category": "Drama / Nacional",
                "date": "2026-09-02T20:00:00.000Z",
                "location": "Teatro San Ginés, Mallinkrodt 112, Providencia (Barrio Bellavista)",
                "capacity": 100,
                "price": 23000,
                "status": "published",
                "organizer": "6a6e5b2e480565606a0df6ac",
                "__v": 0
            },
            {
                "_id": "6a6f9d0bcdedc19b07ba92c0",
                "title": "Romeo y Julieta",
                "descripcion": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
                "category": "Ópera",
                "date": "2026-09-10T20:00:00.000Z",
                "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
                "capacity": 100,
                "price": 20000,
                "status": "published",
                "organizer": "6a6e5b2e480565606a0df6ac",
                "__v": 0
            }
        ],
        "page": 1,
        "limit": 10,
        "total": 4,
        "totalPages": 1
    }

#### Caso 2
    En postman sin haber hecho login

    Metodo:  GET
    URL:     http://localhost:3000/api/events/6a6f9d0bcdedc19b07ba92c0

    Respuesta esperada:
    cotigo HTTP 200 OK

    Respuesta esperada:   Solo una obra de teatro
    {
        "status": "success",
        "payload": {
            "_id": "6a6f9d0bcdedc19b07ba92c0",
            "title": "Romeo y Julieta",
            "descripcion": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
            "category": "Ópera",
            "date": "2026-09-10T20:00:00.000Z",
            "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
            "capacity": 100,
            "price": 20000,
            "status": "published",
            "organizer": "6a6e5b2e480565606a0df6ac",
            "__v": 0
        }
    }

#### Caso 3
    En postman sin haber hecho login

    Metodo:  POST
    URL:     http://localhost:3000/api/events

    Respuesta esperada:
    cotigo HTTP 401 Unauthorized

    Respuesta esperada:
        Unauthorized

    No he logrado capturar un error personalizado



#### Caso 4
    En postman con login con usuario ana@mail.com (user)

    Metodo:  POST
    URL:     http://localhost:3000/api/events

    Respuesta esperada:
    cotigo HTTP 403

    {
        "status": "error",
        "message": "No tiene permisos para realizar esta acción"
    }

#### Caso 5
    En postman con login con usuario jose@mail.com (organizer) se modifica fecha del evento donde él NO es organizer

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6f9d0bcdedc19b07ba92c0
    Body:
    {
        "title": "Romeo y Julieta",
        "descripcion": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
        "category": "Ópera",
        "date": "2026-08-01T20:00:00.000Z",
        "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
        "capacity": 100,
        "price": 20000,
        "status": "published"
    }

    Respuesta esperada:
    cotigo HTTP 403
    Respuesta esperada:
    {
        "status": "error",
        "message": "No tienes permiso para modificar eventos ajenos"
    }

#### Caso 6
    En postman con login con usuario patricio@mail.com (organizer) se modifica fecha del evento donde él SI es organizer

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6f9d0bcdedc19b07ba92c0
    Body:
    {
        "title": "Romeo y Julieta",
        "descripcion": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
        "category": "Ópera",
        "date": "2026-08-01T20:00:00.000Z",
        "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
        "capacity": 100,
        "price": 20000,
        "status": "finished"
    }

    Respuesta esperada:
    cotigo HTTP 200
    Respuesta esperada:
    {
        "status": "success",
        "payload": {
            "_id": "6a6f9d0bcdedc19b07ba92c0",
            "title": "Romeo y Julieta",
            "descripcion": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
            "category": "Ópera",
            "date": "2026-08-01T20:00:00.000Z",
            "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
            "capacity": 100,
            "price": 20000,
            "status": "cancelled",
            "organizer": "6a6e5b2e480565606a0df6ac",
            "__v": 0
        }
    }


    Si se intenta modificar nuevamente


    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6f9d0bcdedc19b07ba92c0
    Body:
    {
        "title": "Romeo y Julieta",
        "descripcion": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
        "category": "Ópera",
        "date": "2026-08-01T20:00:00.000Z",
        "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
        "capacity": 100,
        "price": 20000,
        "status": "cancelled"
    }

    Respuesta esperada:
    cotigo HTTP 400
    {
        "status": "error",
        "message": "No se pueden modificar eventos cancelados"
    }

