export const errorHandler = (err, req, res, next) => {
    let statusCode = 500;
    let message = 'Error interno del servidor';

    // Manejamos nuestro formato "CÓDIGO|Mensaje" de los servicios
    if (err.message && err.message.includes('|')) {
        const [code, msg] = err.message.split('|');
        const parsedCode = parseInt(code);
        if (!isNaN(parsedCode)) {
            statusCode = parsedCode;
        }
        message = msg;
    } 
    else if (err.name === 'CastError') {
        statusCode = 400;
        message = 'El formato del ID provisto es inválido';
    }
    else if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors).map(val => val.message).join(', ');
    }
    else if ( err.message.toLowerCase().trim().includes('missing credentials')) {
        statusCode = 401;
        message = 'Credenciales inválidas';
    } 
    else if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyValue || {})[0] || 'campo';
        message = `El valor ingresado para '${field}' ya está registrado.`;
    } 
    else if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        statusCode = 400;
        message = 'El body (JSON) tiene un formato inválido';
    } 
    else {
        // Logs con error técnico solo en consola del backend para debug
        console.error('Error no controlado en la API:', err);
    }

    res.status(statusCode).json({
        status: 'error',
        message
    });
};