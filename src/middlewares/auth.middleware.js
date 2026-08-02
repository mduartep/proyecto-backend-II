import passport from 'passport';

export const passportCall = (strategy) => {
    return async (req, res, next) => {
        passport.authenticate(strategy, { session: false }, function (err, user, info) {
            // Si hay un error interno de la aplicación, se pasa al manejador de errores
            if (err) return next(err);
            
            // Si Passport rechaza la autenticación (ej. no hay cookie, token expirado)
            if (!user) {
                // Obtener el mensaje de error de Passport
                let errorMessage = info && info.message ? info.message : info?.toString();
                
                // Personalizar mensaje de error
                if (errorMessage === 'No auth token') {
                    errorMessage = 'No autenticado';
                }
                
                // Si la estrategia es "register" se usa error 409 (Conflicto), para todo lo demás 401 (No autorizado)
                const statusCode = strategy === 'register' ? 409 : 401; 
                
                return res.status(statusCode).json({
                    status: 'error',
                    message: errorMessage
                });
            }
            
            req.user = user;
            next();
        })(req, res, next);
    };
};