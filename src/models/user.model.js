import {Schema, model} from "mongoose"

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ['admin', 'organizer', 'user'],
      default: 'user'
    }
  },
  {
    timestamps: true
  }
)

export const userModel = model('user', userSchema);