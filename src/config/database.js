import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDB(){
    try{
        await mongoose.connect(env.MONGO_URL)
    } catch (error) {
        console.error('Error al conectar MongoDB', error)
    }
}