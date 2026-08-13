import { UserRepository } from '../repositories/user.repository.js';
import { createHash, isValidPassword } from '../utils/hash.js';
import { normalizeEmail } from '../utils/utils.js';

const userRepository = new UserRepository();

export class SessionService {
    async register(userData) {
        const { first_name, last_name, email, password } = userData;

        // 1. Validaciones básicas de entrada (Fail-Fast)
        if (!first_name || !last_name || !email || !password) {
            throw new Error('400|Todos los campos son obligatorios');
        }

        // 2. Normalización de datos
        const normalizedEmail = await normalizeEmail(email);

        // 3. Control de email duplicado
        const existingUser = await userRepository.getUserByEmail(normalizedEmail);
        if (existingUser) {
            throw new Error('409|El correo electrónico ya está registrado');
        }

        // 4. Hashing de contraseña y asignación de rol por defecto
        const hashedPassword = await createHash(password);

        const newUser = await userRepository.createUser({
            first_name,
            last_name,
            email: normalizedEmail,
            password: hashedPassword,
            role: 'user' // Forzamos el rol por defecto en el backend
        });
        return newUser;
    }

    async login(email, password) {
        if (!email || !password) {
            throw new Error('400|Email y contraseña son obligatorios');
        }

        const normalizedEmail = await normalizeEmail(email);
        const user = await userRepository.getUserByEmail(normalizedEmail);

        // validar existencia de usuario
        if (!user) {
            console.log(`Intento de login fallido: El correo ${normalizedEmail} no existe.`);
            throw new Error('401|Credenciales inválidas');
        }

        // validar si la contraseña es correcta
        const validPass = await isValidPassword(password, user.password);
        if (!validPass) {
            console.log(`Intento de login fallido: Contraseña incorrecta para ${normalizedEmail}.`);
            throw new Error('401|Credenciales inválidas');
        }

        return user;
    }
}