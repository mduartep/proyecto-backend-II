import express from 'express';
import { connectDB } from './config/database.js';
import { env } from './config/env.js';
import cookieParser from "cookie-parser";


import userRouter from './routes/user.route.js';
import ticketRouter from './routes/ticket.route.js';
import eventRouter from './routes/event.route.js';
import healthRouter from './routes/health.route.js';
import sessionRouter from './routes/session.route.js';
import passport from 'passport';
import './config/passport.config.js';

const app = express()

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// passport
app.use(passport.initialize());


app.use( "/api/users",userRouter)
app.use( "/api/events",eventRouter)
app.use("/api/tickets", ticketRouter);
app.use("/api/health", healthRouter);
app.use("/api/sessions", sessionRouter);

app.listen(env.PORT , () => {
    connectDB().then (
        console.log('Base de datos conectada')
    )
    console.log (`Servidor escuchando en el puerto ${env.PORT}`)
})