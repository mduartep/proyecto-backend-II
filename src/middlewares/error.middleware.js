export const errorHandler = (error, req, res, next) => {
    let statusCode = 500;
    let message = 'Error interno del servidor';

    // Manejamos nuestro formato "CÓDIGO|Mensaje" de los servicios
    if (error.message && error.message.includes('|')) {
        const [code, msg] = error.message.split('|');
        const parsedCode = parseInt(code);
        if (!isNaN(parsedCode)) {
            statusCode = parsedCode;
        }
        message = msg;
    } else if (error.name === 'CastError') {
        statusCode = 400;
        message = 'El formato del ID provisto es inválido';
    } else {
        // Logs con error técnico solo en consola del backend para debug
        console.error(error);
    }

    res.status(statusCode).json({
        status: 'error',
        message
    });
};