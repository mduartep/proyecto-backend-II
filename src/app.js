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

const app = express()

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

// Middleware de errores
app.use(errorHandler);

app.listen(env.PORT , () => {
    connectDB().then (
        console.log('Base de datos conectada')
    )
    console.log (`Servidor escuchando en el puerto ${env.PORT}`)
})