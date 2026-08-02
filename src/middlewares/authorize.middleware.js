


export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        // Validar autenticación del usuario
        if (!req.user) {
            return res.status(401).json({ 
                status: 'error', 
                message: 'No autenticado' 
            });
        }
        
        // validar permisos del rol del usuario
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                status: 'error', 
                message: 'No tiene permisos para realizar esta acción' 
            });
        }
        
        next();
    };
};