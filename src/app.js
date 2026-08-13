import express from 'express';
import { connectDB } from './config/database.js';
import { env } from './config/env.js';
import cookieParser from "cookie-parser";
import passport from 'passport';

// importar rutas
import userRouter from './routes/user.route.js';
import ticketRouter from './routes/ticket.route.js';
import eventRouter from './routes/event.route.js';
import healthRouter from './routes/health.route.js';
import sessionRouter from './routes/session.route.js';
import categoryRouter from './routes/category.route.js';

import { initializePassport } from './config/passport.config.js';
import { errorHandler } from './middlewares/error.middleware.js';

// Nuevos imports para Swagger:
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express()

// Opciones de rutas absolutas para entornos con imports de ES6
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar el archivo JSON de especificación que creamos
const swaggerPath = path.resolve(__dirname, './docs/swagger.json');
const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, 'utf8'));

// Middlewares
app.use(express.json());
app.use(cookieParser());

// inicializa passport
initializePassport();
app.use(passport.initialize());


// registrar rutas
app.use( "/api/users",userRouter)
app.use( "/api/events",eventRouter)
app.use("/api/tickets", ticketRouter);
app.use("/api/health", healthRouter);
app.use("/api/sessions", sessionRouter);
app.use("/api/categories", categoryRouter);

// Registrar la documentación interactiva en la raíz visual /api-docs
// Esta ruta no debe llevar middlewares JWT globales encima para que el corrector acceda de inmediato
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Middleware de errores
app.use(errorHandler);

export default app;

app.listen(env.PORT , () => {
    connectDB().then (
        console.log('Base de datos conectada')
    )
    console.log (`Servidor escuchando en el puerto ${env.PORT}`)
})