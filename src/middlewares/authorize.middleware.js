
export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        // Validar autenticación del usuario
        if (!req.user) {
           return next(new Error('401|No autenticado'));
        }
        
        // validar permisos del rol del usuario
        if (!allowedRoles.includes(req.user.role)) {
            return next(new Error('403|No tienes permisos para realizar esta acción'));
        }
        
        next();
    };
};