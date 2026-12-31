import { Schema, model } from "mongoose";

const projectSchema = new Schema({
    idea: {
        type: String,
        required: true,
        trim: true,
        minLength: 10,
        maxLength: 4000,
    }
},{
    timestamps: true
});

export const Project = model("Project", projectSchema);
