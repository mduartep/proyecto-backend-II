import nodemailer from 'nodemailer';
import { env } from './env.js';

export const transporter = nodemailer.createTransport({
    host: env.MAIL_HOST,
    port: Number(env.MAIL_PORT),
    secure: parseInt(env.MAIL_PORT) === 465,
    auth: {
        user: env.MAIL_USER,
        pass: env.MAIL_PASS
    },
    connectionTimeout: 5000, // 5 segundos máximo para establecer la conexión TCP
    greetingTimeout: 5000,   // 5 segundos máximo para esperar el saludo del servidor SMTP
    socketTimeout: 5000      // 5 segundos máximo de inactividad en el socket
});