import express from 'express';
import { connectDB } from './config/database.js';
import { env } from './config/env.js';

import userRouter from './routes/user.route.js';
import ticketRouter from './routes/ticket.route.js';
import eventRouter from './routes/event.route.js';
import healthRouter from './routes/health.route.js';


const app = express()

app.use( "/api/users",userRouter)
app.use( "/api/events",eventRouter)
app.use("/api/tickets", ticketRouter);
app.use("/api/health", healthRouter);

app.listen(env.PORT , () => {
    connectDB().then (
        console.log('Base de datos conectada')
    )
    console.log (`Servidor escuchando en el puerto ${env.PORT}`)
})