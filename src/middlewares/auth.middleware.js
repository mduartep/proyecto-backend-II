import passport from 'passport';

export const authenticateJWT = (req, res, next) => {
    passport.authenticate('current', { session: false }, (err, user, info) => {
        if (err) {
            return next(err); 
        }
        
        // Si el token no existe, está expirado o es inválido
        if (!user) {
            return next(new Error('401|No autenticado'));
        }
        
        req.user = user;
        next();
    })(req, res, next);
};
