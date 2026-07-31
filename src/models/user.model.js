import {Schema, model} from "mongoose"

const userSchema = new Schema(
  {
    first_name: {
        type: String,
        required: true,
        trim: true
    },
    last_name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            "el formato de email no es válido"
      ]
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

const userModel = model("user", userSchema);
export default userModel;