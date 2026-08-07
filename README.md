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
                "description": "Ficción sobre un grupo de escolares y su profesora momentos antes de la licenciatura.",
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
                "description": "Montaje de temporada con funciones de jueves a sábado",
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
                "description": "Adaptación basada en la novela de Hernán Rivera Letelier.",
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
                "description": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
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
            "description": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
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
        "description": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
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
        "description": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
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
            "description": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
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
        "description": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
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



## Entrega 7

En pre-entrega 7 se define estructura de ticketModel
Se incorpora DAO y Repository de tickets, como también se incorpora en services la logica de negocio de tickets. 
Se instala nodemailer para notificaciones, por lo que se incorporan nuevas variables de entorno
 no se incorporan nuevas rutas, sino que se modifica la forma de autenticación o validación utilizando Passport.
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
- nodemailer


### Instalación de componentes

    npm install nodemailer



### Matriz de Permisos (Roles)

| Acción | User | Organizer | Admin |
| ------ | ------ | ------ | ------ |
| Ver eventos publicados | Si | Si | Si |
| Crear eventos |   | Si | Si |
| Modificar/cancelar eventos **propios** |   | Si | Si |
| Modificar/cancelar **cualquier** evento |   |   | Si |
| Cancelar **ticket propio** | Si | Si | Si |



##  Reglas de Negocio Clave
**Eventos:** No se permiten fechas pasadas al crear. La capacidad debe ser mayor a 0. Solo tienen estado: `draft`, `published`, `cancelled` o `finished`.

**Tickets:** La inscripción valida que el evento exista y esté publicado. El cupo se resta contando solo los tickets en estado `active` (si alguien cancela, el cupo se libera).

**Notificaciones:** Se envía un correo confirmando la reserva y generando un código único de ticket.



## Endpoints Principales y Uso

### Sesiones (/api/sessions)
* `POST /register`: Registro de usuario.
* `POST /login`: Valida credenciales y crea una cookie HTTP Only con JWT.
* `GET /current`: Devuelve datos del usuario autenticado.
* `POST /logout`: Elimina la cookie de sesión.

### Eventos (/api/events)
* `GET /`: Lista de eventos. Soporta filtros y ordenamientos por parámetros (ej. `?status=published&category=comedia&sort=date`).
* `POST /`: Creación de evento (solo usuarios con rol `organizer` o `admin`).

### Tickets (/api/tickets & /api/events/:eid/tickets)
* `POST /api/events/:eid/tickets`: Inscripción para un evento.
* `GET /api/tickets/my-tickets`: Devuelve los tickets del usuario logueado con los datos del evento integrado.
* `PATCH /api/tickets/:tid/cancel`: Cambia el estado del ticket a `cancelled` liberando el cupo.




### Para probar

Para probar usando Postman

#### Caso 1:
   Intentar crear un evento con rol de usuario común (Ana)

    Metodo:  POST
    URL:     http://localhost:3000/api/events
    Body (json)
            {
                "first_name": "Ana",
                "last_name": "Pérez",
                "email": "ana@mail.com",
                "password": "Secreta123"
            }

    Respuesta esperada:

    codigo 403
    {
        "status": "error",
        "message": "No tiene permisos para realizar esta acción"
    }


#### Caso 2:
   Intentar crear un evento con rol de usuario organizer (Jose), para una fecha pasada o capacidad cero (Jose)

    Metodo:  POST
    URL:     http://localhost:3000/api/events
    Body (json)
    {
        "title": "Obra de prueba",
        "description": "Caso para probar validaciones",
        "category": "Drama",
        "date": "2023-01-01T20:00:00.000Z", 
        "location": "Teatro Test",
        "capacity": 0, 
        "price": -5000 
    }
    Respuesta esperada:

    codigo 400
    {
        "status": "error",
        "message": "No se puede crear un evento con fecha pasada"
    }



#### Caso 3:
   Intentar modificar una obra del usuario mismo organizer (Jose)

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6f9bbbcdedc19b07ba92bd 
    Body (json)
    {
        "price": 14000,
        "capacity": 160
    }

    Respuesta esperada:

    codigo 200
    {
        "status": "success",
        "payload": {
            "_id": "6a6f9bbbcdedc19b07ba92bd",
            "title": "La mala clase",
            "description": "Ficción sobre un grupo de escolares y su profesora momentos antes de la licenciatura.",
            "category": "Drama / Contemporánea",
            "date": "2026-09-01T19:30:00.000Z",
            "location": "Teatro UC, Jorge Washington 26, Ñuñoa",
            "capacity": 160,
            "price": 14000,
            "status": "published",
            "organizer": "6a6eba9efd9940335d653bcc",
            "__v": 0,
            "updatedAt": "2026-08-02T22:40:53.309Z"
        }
    }

#### Caso 5:
   Con usuario admin (Marcelo) modifica obra de otro organizador

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6f9cb6cdedc19b07ba92bf 
    Body (json)
    {
        "price": 25000,
        "description": "Adaptación basada en la novela de Hernán Rivera Letelier (Edición Especial)."
    }
    Respuesta esperada:

    codigo 200
    {
        "status": "success",
        "payload": {
            "_id": "6a6f9cb6cdedc19b07ba92bf",
            "title": "La contadora de películas",
            "description": "Adaptación basada en la novela de Hernán Rivera Letelier.",
            "category": "Drama / Nacional",
            "date": "2026-09-02T20:00:00.000Z",
            "location": "Teatro San Ginés, Mallinkrodt 112, Providencia (Barrio Bellavista)",
            "capacity": 100,
            "price": 25000,
            "status": "published",
            "organizer": "6a6e5b2e480565606a0df6ac",
            "__v": 0,
            "updatedAt": "2026-08-02T22:45:56.925Z"
        }
    }


#### Caso 6:
   Con usuario organizer Patricio, se cancela su obra "Romeo y Julieta"

    Metodo:  PATCH
    URL:     http://localhost:3000/api/events/6a6f9d0bcdedc19b07ba92c0/status 
 
     Respuesta esperada:
    {
        "status": "success",
        "payload": {
            "_id": "6a6f9d0bcdedc19b07ba92c0",
            "title": "Romeo y Julieta",
            "description": "Clásico de la lírica mundial basado en la tragedia de Shakespeare.",
            "category": "Ópera",
            "date": "2026-08-01T20:00:00.000Z",
            "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
            "capacity": 100,
            "price": 20000,
            "status": "cancelled",
            "organizer": "6a6e5b2e480565606a0df6ac",
            "__v": 0,
            "updatedAt": "2026-08-02T22:54:29.914Z"
        }
    }


#### Caso 7:
   Con usuario organizer Patricio, se intenta modificar su obra "Romeo y Julieta"

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6f9d0bcdedc19b07ba92c0 
    Body (json)
    {
        "capacity": 200,
        "price": 18000
    }
    Respuesta esperada:

    codigo 200
    {
        "status": "error",
        "message": "No se pueden modificar eventos cancelados"
    }


#### Caso 8:
   Listar obras con filtros, paginación y orden por fecha

    Metodo:  GET
    URL:     http://localhost:3000/api/events?status=published&category=Drama / Contemporánea&page=1&limit=2&sort=date 


    Respuesta esperada:

    codigo 200
    {
        "status": "success",
        "data": [
            {
                "_id": "6a6f9bbbcdedc19b07ba92bd",
                "title": "La mala clase",
                "description": "Ficción sobre un grupo de escolares y su profesora momentos antes de la licenciatura.",
                "category": "Drama / Contemporánea",
                "date": "2026-09-01T19:30:00.000Z",
                "location": "Teatro UC, Jorge Washington 26, Ñuñoa",
                "capacity": 160,
                "price": 14000,
                "status": "published",
                "organizer": "6a6eba9efd9940335d653bcc",
                "__v": 0,
                "updatedAt": "2026-08-02T22:40:53.309Z"
            }
        ],
        "page": 1,
        "limit": 2,
        "total": 1,
        "totalPages": 1
    }


#### Caso 9:
   Consultar evento que no existe

    Metodo:  GET
    URL:     http://localhost:3000/api/events/6a6f9d0bcdedc19b00000000 


    Respuesta esperada:

    codigo 200
    {
        "status": "error",
        "message": "Evento no encontrado"
    }



#### Caso 10:
   conectado con usuario con rol user (ana).  Inscripción a un evento

    Metodo:  POST
    URL:     http://localhost:3000/api/events/6a6f9bbbcdedc19b07ba92bd/tickets 
    Body (json)
    {
        "quantity": 2
    }

    Respuesta esperada:

    codigo 201
    {
        "status": "success",
        "payload": {
            "user": "6a6c251b96644cca13e6e708",
            "event": "6a6f9bbbcdedc19b07ba92bd",
            "status": "confirmed",
            "quantity": 2,
            "reservationCode": "7391E1AA",
            "cancelledAt": null,
            "_id": "6a6fce56b50624db7845fb90",
            "createdAt": "2026-08-02T23:10:14.983Z",
            "updatedAt": "2026-08-02T23:10:14.983Z",
            "__v": 0
        }
    }



#### Caso 11:
   si mismo usuario de caso 10 lanza una nueva inscripcion

    Metodo:  POST
    URL:     http://localhost:3000/api/events/6a6f9bbbcdedc19b07ba92bd/tickets 
    Body (json)
    {
        "quantity": 1
    }

    Respuesta esperada:

    codigo 409
    {
        "status": "error",
        "message": "Ya tienes una inscripción activa para este evento"
    }







## Entrega 8

En pre-entrega 8 se mantiene la estructura de carpetas.   
Se agrega modelo de Categorías ytambien todas sus componentes asociadas (DAO, repository, DTO, service, controller, ruta)
Se retocan componentes de usuario y de sesion, para separar componentes en sus diferentes capas
Se retocan varias componentes DAO, Repository y DTO para corregir la nomenclatura de nombre de clases (capitalizada)
Se corrige ruta de salud para adecuarla al manejo de capas.



### Matriz de Permisos (Roles)

| Acción | User | Organizer | Admin |
| ------ | ------ | ------ | ------ |
| Ver eventos publicados | Si | Si | Si |
| Crear eventos |   | Si | Si |
| Modificar/cancelar eventos **propios** |   | Si | Si |
| Modificar/cancelar **cualquier** evento |   |   | Si |
| Cancelar **ticket propio** | Si | Si | Si |



##  Reglas de Negocio Clave
**Eventos:** No se permiten fechas pasadas al crear. La capacidad debe ser mayor a 0. Solo tienen estado: `draft`, `published`, `cancelled` o `finished`.

**Tickets:** La inscripción valida que el evento exista y esté publicado. El cupo se resta contando solo los tickets en estado `active` (si alguien cancela, el cupo se libera).

**Notificaciones:** Se envía un correo confirmando la reserva y generando un código único de ticket.



## Endpoints Principales y Uso

### Sesiones (/api/sessions)
* `POST /register`: Registro de usuario.
* `POST /login`: Valida credenciales y crea una cookie HTTP Only con JWT.
* `GET /current`: Devuelve datos del usuario autenticado.
* `POST /logout`: Elimina la cookie de sesión.

### Eventos (/api/events)
* `GET /`: Lista de eventos. Soporta filtros y ordenamientos por parámetros (ej. `?status=published&category=comedia&sort=date`).
* `POST /`: Creación de evento (solo usuarios con rol `organizer` o `admin`).

### Tickets (/api/tickets & /api/events/:eid/tickets)
* `POST /api/events/:eid/tickets`: Inscripción para un evento.
* `GET /api/tickets/my-tickets`: Devuelve los tickets del usuario logueado con los datos del evento integrado.
* `PATCH /api/tickets/:tid/cancel`: Cambia el estado del ticket a `cancelled` liberando el cupo.




### Para probar

Para probar usando Postman

#### Caso 1:
   Crear Categorías sin estar logueado

    Metodo:  POST
    URL:     http://localhost:3000/api/categories
    Body (json)
    {
        "name": "Drama / Contemporánea",
        "description": "Obras de teatro con problemas de la vida de nuestra época"
    }

    Respuesta esperada:   codigo 401 Unauthorized   (OK porque solo puede hacerlo un admini)


    luego, loguearse con usuario administrador   y  probar con mismo caso

    Respuesta esperada:




## Entrega 8

En pre-entrega 8 se mantiene la estructura de carpetas
Separar la logica de negocio y el acceso de la base de datos usando las capas DAO, Repository y DTO.   
Se incorpora modelo de Categorias y todas sus capas asociadas
La idea es aislar completamente estas capas pensando incluso en que podríamos cambiar MongoDB por alguna otra base datos
Se corrigen todas las rutas para estructurar las componentes en las diferentes capas.  
Se aprovecha de normalizar nombres de clases y componentes.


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
- nodemailer


```text
src/
├── app.js                      # Punto de entrada y configuración/arranque del servidor
├── config/                     # Configuraciones globales (base de datos, variables de entorno)
│   ├── database.js             # Conexión a MongoDB Atlas
│   ├── mailer.config.js        # Transporter de Nodemailer
│   └── passport.config.js      # Estrategias centralizadas de Passport
├── controllers/                # Controladores (manejo de peticiones HTTP y respuestas)
│   ├── sessions.controller.js  # Controlador de sesiones
│   ├── events.controller.js    # Controlador de eventos
│   ├── tickets.controller.js   # Controlador de tickets
│   └── category.controller.js  # Controlador de categorias
├── dao/                        # Data Access Object (operaciones directas con la base de datos)
│   ├── user.dao.js             # DAO de usuarios
│   ├── event.dao.js            # DAO de eventos
│   ├── ticket.dao.js           # DAO de tickets
│   └── category.dao.js         # DAO de categorias
├── dto/                        # Data Transfer Object (estructuras para entregas)
│   ├── user.dto.js             # DTO de usuarios
│   ├── event.dto.js            # DTO de eventos
│   ├── ticket.dto.js           # DTO de tickets
│   └── category.dto.js         # DTO de categorias
├── middlewares/                # Middlewares (autenticación, validación, manejo de errores)
│   ├── auth.middleware.js      # middleware para validar autenticacion
│   ├── authorize.middleware.js # middleware de autorización de roles
│   └── error.middleware.js     # middleware para el manejo de errores
├── models/                     # Modelos y esquemas de datos (Mongoose)
│   ├── user.model.js           # Modelo de usuarios
│   ├── event.model.js          # Modelo de eventos
│   ├── ticket.model.js         # Modelo de tickets
│   └── category.model.js       # Modelo de categorias
├── repositories/               # Patrón Repository (capa de abstracción sobre el acceso a datos)
│   ├── user.repository.js      # Repositorio de usuarios
│   ├── event.repository.js     # Repositorio de eventos
│   ├── ticket.repository.js    # Repositorio de tickets
│   └── category.repository.js  # Repositorio de categorias
├── routes/                     # Definición de rutas y endpoints de la API
│   ├── sessions.router.js      # ruta de sesiones
│   ├── events.router.js        # ruta de eventos
│   ├── tickets.router.js       # ruta de tickets
│   └── category.router.js      # ruta de categorias
├── services/                   # Lógica y reglas de negocio
│   ├── session.service.js      # servicio (capa de negocios) de sesiones de usuarios
│   ├── event.service.js        # servicio (capa de negocios) de sesiones de eventos
│   ├── ticket.service.js       # servicio (capa de negocios) de sesiones de tickets
│   └── category.service.js     # servicio (capa de negocios) de sesiones de categorias
└── utils/                      # Funciones auxiliares y utilidades generales
│   ├── hash.js                 # utilitario para hash
│   ├── jwt.js                  # utilitario para manejo de tokens
│   ├── utils.js                # funciones generales
```



### Matriz de Permisos (Roles)


| Acción | User | Organizer | Admin |
| ------ | ------ | ------ | ------ |
| Ver Salud de la API | Si | Si | Si |
| Registrar Usuario | Si | Si | Si |
| Registrar Usuario | Si | Si | Si |
| Registrar Usuario | Si | Si | Si |
| Registrar Usuario | Si | Si | Si |
| Ver Salud de la API | Si | Si | Si |
| Registrar Usuario | Si | Si | Si |
| Login/logout | Si | Si | Si |
| Ver usuario conectado "current" | Si | Si | Si |
| Ver categorias | Si | Si | Si |
| Crear categorias |   |   | Si |
| Modificar categorias |   |   | Si |
| Ver eventos publicados | Si | Si | Si |
| Ver evento especifico | Si | Si | Si |
| Comprar ticket a un evento | Si | Si | Si |
| Crear eventos |   | Si | Si |
| Modificar/cancelar eventos **propios** |   | Si | Si |
| Modificar/cancelar **cualquier** evento |   |   | Si |
| Ver tickets de un evento |   | Si | Si |
| Ver ticket propio | Si | Si | Si |
| Cancelar ticket | Si | Si | Si |



##  Reglas de Negocio Clave

**Eventos:** No se permiten fechas pasadas al crear. La capacidad debe ser mayor a 0. Solo tienen estado: `draft`, `published`, `cancelled` o `finished`.

**Tickets:** La inscripción valida que el evento exista y esté publicado. El cupo se resta contando solo los tickets en estado `active` (si alguien cancela, el cupo se libera).

**Notificaciones:** Se envía un correo confirmando la reserva y generando un código único de ticket.



## Endpoints Principales y Uso

### Salud (/api/health)
* `GET /api/health`: Estado de salud de la API.

### Sesiones (/api/sessions)
* `POST /api/sessions/register`: Registro de usuario.
* `POST /api/sessions/login`: Valida credenciales y crea una cookie HTTP Only con JWT.
* `GET /api/sessions/current`: Devuelve datos del usuario autenticado.
* `POST /api/sessions/logout`: Elimina la cookie de sesión.

### Eventos (/api/events)
* `POST /api/events`: Creación de evento (solo usuarios con rol `organizer` o `admin`).
* `PUT /api/events/:id`: Modificación de evento (solo usuarios con rol `organizer` o `admin`).
* `PATCH /api/events/:id/status`: Cancelación de evento (solo usuarios con rol `organizer` o `admin`).
* `GET /api/events`: Lista de eventos. Soporta filtros y ordenamientos por parámetros (ej. `?status=published&category=musical&sort=date`).
* `GET /api/events/:id`: Ver un evento específico
* `POST /api/events/:eid/tickets`: Compra de tickets para un evento

### Tickets (/api/tickets & /api/events/:eid/tickets)
* `POST /api/tickets/:eid/tickets`: Compra de tickets para un evento
* `GET /api/tickets/my-tickets`: Devuelve los tickets del usuario logueado con los datos del evento integrado.
* `PATCH /api/tickets/:tid/cancel`: Cancelar compra de ticket. Cambia el estado del ticket a `cancelled` liberando el cupo.


## Códigos de Estado aplicados

* `200 OK`: Para lecturas, actualizaciones y eliminaciones lógicas exitosas
* `201 Created`: Para registros, creaciones de eventos e inscripciones exitosas
* `400 Bad Request`: Para validaciones de datos incorrectos de entrada (capacidad <= 0, precio negativo, fechas pasadas, etc.)
* `401 Unauthorized`: Cuando el usuario no está autenticado (falta o invalidez de la cookie JWT)
* `403 Forbidden`: Cuando el usuario está autenticado pero no tiene permisos para el rol o el recurso específico
* `404 Not Found`: Para recursos inexistentes
* `409 Conflict`: Para colisiones de datos únicas (mismo correo en registro o duplicidad activa en inscripciones de eventos)





### Para probar

Para probar usando Postman

#### Caso 1:
    Sin estar conectado, se intenta crear categoría

    Metodo:  POST
    URL:     http://localhost:3000/api/categories
    Body (json)
    {
        "name": "Drama / Contemporánea",
        "description": "Obras de teatro con problemas de la vida de nuestra época"
    }

    Respuesta esperada:  401 Unauthorized
    {
        "status": "error",
        "message": "No autenticado"
    }

    Al conectarse con usuario con rol "user", se intenta crear categoría (usando misma ruta y body)

    Respuesta esperada:  403 Forbidden
    {
        "status": "error",
        "message": "No tiene permisos para realizar esta acción"
    }


    Al conectarse con usuario con rol "admin", se intenta crear categoría (usando misma ruta y body)

    Respuesta esperada:  201 Created
    {
    "status": "success",
    "payload": {
        "id": "6a74ecb720cc7fd247dd9daf",
        "name": "Drama / Contemporánea",
        "description": "Obras de teatro con problemas de la vida de nuestra época"
    }
}


#### Caso 2:
    Con usuario con rol "admin" intentar crear categoria ya existente

    Metodo:  POST
    URL:     http://localhost:3000/api/categories
    Body (json)
    {
        "name": "Drama / Contemporánea",
        "description": "Intento de registro duplicado"
    }

    Respuesta esperada:  409 Conflict
    {
        "status": "error",
        "message": "La categoría teatral ya se encuentra registrada"
    }


#### Caso 3:
    Ver todas las categorias

    Metodo:  GET
    URL:     http://localhost:3000/api/categories

    Respuesta esperada:  200 OK
    {
        "status": "success",
        "payload": [
            {
                "id": "6a74ecb720cc7fd247dd9daf",
                "name": "Drama / Contemporánea",
                "description": "Obras de teatro con problemas de la vida de nuestra época"
            },
            {
                "id": "6a752900fe87e1ba552b2b8c",
                "name": "Comedia / Drama",
                "description": "Obra que mezcla momentos divertidos, tristes o serios de la vida real"
            },
            {
                "id": "6a75293efe87e1ba552b2b8d",
                "name": "Drama / Nacional",
                "description": "Obra con historias dramáticas hechas por autores del país. Muestra nuestra identidad y nuestra forma de vivir"
            },
            {
                "id": "6a7529b8fe87e1ba552b2b8e",
                "name": "Musical",
                "description": "Obra con istorias contadas con canciones y bailes. Gran despliegue de música y talento en vivo."
            }
        ]
    }



#### Caso 4:
    Modificar una categoria con usuario "admin"

    Metodo:  PUT
    URL:     http://localhost:3000/api/categories/6a7529b8fe87e1ba552b2b8e
    Body (json)
    {
        "description": "Espectáculo de canto, actuación y danza con música en vivo."
    }

    Respuesta esperada:  200 OK
    {
        "status": "success",
        "payload": {
            "id": "6a7529b8fe87e1ba552b2b8e",
            "name": "Musical",
            "description": "Espectáculo de canto, actuación y danza con música en vivo."
        }
    }


#### Caso 5:
    Crear nuevo usuario

    Metodo:  POST
    URL:     http://localhost:3000/api/session/register
    Body (json)
    {
        "first_name": "Claudio",
        "last_name": "Arrau",
        "email": "claudio@mail.com",
        "password": "Secreta123"
    }
    Respuesta esperada:  201 Created
    {
        "status": "success",
        "message": "Usuario registrado correctamente",
        "payload": {
            "id": "6a6c251b96644cca13e6e799",
            "first_name": "Claudio",
            "last_name": "Arrau",
            "email": "claudio@mail.com",
            "role": "user"
        }
    }

#### Caso 6:
    login con claudio@mail.com

    Metodo:  POST
    URL:     http://localhost:3000/api/session/login
    Body (json)
    {
        "email": "claudio@mail.com",
        "password": "Password123"
    }

    Respuesta esperada:  200 OK
    {
        "status": "success",
        "message": "Login correcto"
    }


#### Caso 7:
    login fallido con claudio@mail.com

    Metodo:  POST
    URL:     http://localhost:3000/api/session/login
    Body (json)
    {
        "email": "claudio@mail.com",
        "password": "claveIncorrecta"
    }

    Respuesta esperada:  401 Unauthorized
    {
        "status": "error",
        "message": "Credenciales inválidas"
    }

    aca me está dando Unauthorized (no he podido capturar bien el mensaje para devolver error manejado)



#### Caso 8:
    Crear evento por parte de un usuario con rol "organizer"

    Metodo:  POST
    URL:     http://localhost:3000/api/events
    Body (json)
    {
        "title": "Función de Gala íntima",
        "description": "Una presentación exclusiva para muy pocos asistentes en Ñuñoa",
        "category": "6a6f9bbbcdedc19b07ba92cc", 
        "date": "2026-09-15T20:00:00.000Z",
        "location": "Teatro UC",
        "capacity": 50,
        "price": 15000
    }

    Respuesta esperada:  201 Created
    {
        "status": "success",
        "payload": {
            "id": "6a75429c211a85b6b4fdd038",
            "title": "Función de Gala íntima",
            "description": "Una presentación exclusiva para muy pocos asistentes en Ñuñoa",
            "category": "6a6f9bbbcdedc19b07ba92cc",
            "date": "2026-09-15T20:00:00.000Z",
            "location": "Teatro UC",
            "capacity": 50,
            "price": 15000,
            "status": "draft",
            "organizer": {
                "id": "6a6eba9efd9940335d653bcc"
            }
        }
    }


#### Caso 8:
    Crear evento por parte de un usuario con rol "organizer" con fecha pasada

    Metodo:  POST
    URL:     http://localhost:3000/api/events
    Body (json)
    {
        "title": "Función de Gala íntima",
        "description": "Una presentación exclusiva para muy pocos asistentes en Ñuñoa",
        "category": "6a6f9bbbcdedc19b07ba92cc", 
        "date": "2026-01-15T20:00:00.000Z",
        "location": "Teatro UC",
        "capacity": 50,
        "price": 15000
    }

    Respuesta esperada:  400 Bad Request
    {
        "status": "error",
        "message": "No se puede crear un evento con fecha pasada"
    }


#### Caso 9:
    Modificar evento por parte de un usuario con rol "admin"

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a75429c211a85b6b4fdd038
    Body (json)
    {
        "price": 18000
    }

    Respuesta esperada:  200 OK
    {
        "status": "success",
        "payload": {
            "id": "6a75429c211a85b6b4fdd038",
            "title": "Función de Gala íntima",
            "category": "6a6f9bbbcdedc19b07ba92cc",
            "date": "2026-09-15T20:00:00.000Z",
            "location": "Teatro UC",
            "capacity": 50,
            "price": 18000,
            "status": "draft",
            "organizer": {
                "id": "6a6eba9efd9940335d653bcc",
                "first_name": "Jose",
                "last_name": "Duarte",
                "email": "jose@mail.com",
                "role": "organizer"
            }
        }
    }




#### Caso 10:
    Modificar evento de otro organizer

    Metodo:  PUT
    URL:     http://localhost:3000/api/events/6a6f9cb6cdedc19b07ba92bf
    Body (json)
    {
        "price": 5000
    }

    Respuesta esperada:  403 Forbidden
    {
        "status": "error",
        "message": "No tienes permiso para modificar eventos ajenos"
    }



#### Caso 11:
    Listar eventos

    Metodo:  GET
    URL:     http://localhost:3000/api/events

    Respuesta esperada:  200 OK
    {
        "status": "success",
        "data": [
            {
                "id": "6a6f9d0bcdedc19b07ba92c0",
                "title": "Romeo y Julieta",
                "category": "Ópera",
                "date": "2026-08-01T20:00:00.000Z",
                "location": "Teatro Municipal de Santiago, Agustinas 794, Santiago",
                "capacity": 100,
                "price": 20000,
                "status": "cancelled",
                "organizer": {
                    "id": "6a6e5b2e480565606a0df6ac",
                    "first_name": "Patricio",
                    "last_name": "Pino",
                    "email": "patricio@mail.com",
                    "role": "organizer"
                }
            },
            ...
        ],
        "page": 1,
        "limit": 2,
        "total": 1,
        "totalPages": 1
    }


#### Caso 12:
    Compra de tickets por parte de usuario con rol "user"

    Metodo:  POST
    URL:     http://localhost:3000/api/events/6a6f9cb6cdedc19b07ba92bf/tickets
    Body (json)
    {
        "quantity": 1
    }    

    Respuesta esperada:  201 Created
    {
        "status": "success",
        "payload": {
            "id": "6a754cc8e3caeb43c8df8af0",
            "quantity": 1,
            "reservationCode": "2182A157",
            "status": "confirmed",
            "createdAt": "2026-08-07T03:11:04.209Z",
            "cancelledAt": null,
            "user": {
                "id": "6a6c251b96644cca13e6e708"
            },
            "event": {
                "id": "6a6f9cb6cdedc19b07ba92bf"
            }
        }
    }

    Si vuelve a ejecutarse misma compra
    
    Respuesta esperada:  409 Conflict
    {
        "status": "error",
        "message": "Ya tiene una inscripción confirmada para este evento"
    }




#### Caso 13:
    Validar capacidad del evento.   Previamente bajé la capacidad del evento a 2.   Considerando la compra del punto anterior de 1 entrada, quedaría solo 1 cupo disponible
    Vamos a tratar de comprar 2 entradas con otro usuario

    Metodo:  POST
    URL:     http://localhost:3000/api/events/6a6f9cb6cdedc19b07ba92bf/tickets
    Body (json)
    {
        "quantity": 2
    }    

    Respuesta esperada:  400 Bad Request
    {
        "status": "error",
        "message": "No hay suficientes cupos disponibles"
    }





#### Caso 14:
    Usuario cancela compra de ticket

    Metodo:  PATCH
    URL:     http://localhost:3000/api/events/6a75e56c8f91998b1028af77/cancel

    Respuesta esperada:  200 OK
{
    "status": "success",
    "payload": {
        "id": "6a75e56c8f91998b1028af77",
        "quantity": 1,
        "reservationCode": "69EAB8DE",
        "status": "cancelled",
        "createdAt": "2026-08-07T14:02:20.985Z",
        "cancelledAt": "2026-08-07T15:19:40.754Z",
        "user": {
            "id": "6a6c251b96644cca13e6e708",
            "first_name": "Ana",
            "last_name": "Pérez",
            "email": "ana@mail.com",
            "role": "user"
        },
        "event": {
            "id": "6a6f9cb6cdedc19b07ba92bf",
            "title": "La contadora de películas",
            "category": "Drama / Nacional",
            "date": "2026-09-02T20:00:00.000Z",
            "location": "Teatro San Ginés, Mallinkrodt 112, Providencia (Barrio Bellavista)",
            "capacity": 2,
            "price": 25000,
            "status": "published",
            "organizer": {
                "id": "6a6e5b2e480565606a0df6ac"
            }
        }
    }
}


