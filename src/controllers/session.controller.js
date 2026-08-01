import { generateToken } from "../utils/jwt.js";
import { env } from "../config/env.js";
import { currentUserDTO } from "../dto/currentUser.dto.js";

export async function registerResponse(req,res){
  const userDTO = new currentUserDTO(req.user);
  res.status(201).json({
    status: 'success',
    message: 'Usuario registrado correctamente',
    payload: userDTO
  })
}

export async function loginResponse(req,res){
  const tokenUser = {
    id: req.user._id,
    email: req.user.email,
    role: req.user.role
  }
  const token = await generateToken(tokenUser)
  res.cookie('currentUser', token, {
    httpOnly: true,
    maxAge: 60 * 60 * 1000,
    sameSite: 'lax',
    secure: env.NODE_ENV === 'production'
  })
  res.status(200).json({
    status: 'success',
    message: 'Login correcto'
  })
}

export async function getCurrentUser(req,res){
  const userDTO = new currentUserDTO(req.user);
  res.status(200).json({
    status: 'success',
    payload: {
      id: req.user.id,
      email: req.user.email,
      role: req.user.role
    }
  })
}

export async function logout(req,res){
    // Borrar la cookie
    res.clearCookie('currentUser');
    res.status(200).json({ status: 'success', message: 'Sesión cerrada' });
};
