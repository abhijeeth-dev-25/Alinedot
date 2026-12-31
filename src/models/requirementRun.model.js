import { Schema, model } from "mongoose";

const requirementRunSchema = new Schema({
    projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true},
    model: { type: String, required: true},
    result: {
        summary: { type: String, required: true},
        features: [String],
        acceptanceTests: [String],
        openQuestions: [String]
    }
},{
    timestamps: true
})

export const RequirementRun = model("RequirementRun", requirementRunSchema);