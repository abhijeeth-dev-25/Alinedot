import { Schema, model } from "mongoose";

const projectSchema = new Schema({
    user: {
        type: string,
        required: true,
        trim: true,
        minLength: 10,
        maxLength: 4000,
    }
},{
    timestamps: true
});

export const Project = model("Project", projectSchema);
