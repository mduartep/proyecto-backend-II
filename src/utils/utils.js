import { hash, compare } from "bcrypt";

// funcion createHash que recibe un password y devuelve un hash del mismo.
export async function createHash(password) {
    return await hash(password, 10);
}

export async function isValidPassword(password, hashedPassword)  {
    return await compare(password, hashedPassword);
}

export async function normalizeEmail(email) {
    return email.toLowerCase().trim();
}

export async function isValidPassword(password, hashedPassword) {
    return await compare(password, hashedPassword);
}