import {StateGraph, START, END } from "@langchain/langgraph";
import { NextStepState } from "../schemas/nextStep.state.js";
import { getLatestRequirementRun } from "../services/requirement.service.js";


async function loadLatest({ projectId }) {

    const run = await getLatestRequirementRun(projectId);

    if( !run ){
        return {
            runId: null,
            openQuestions: []
        };
    }

    return {
        runId: String(run._id),
        openQuestions: run.result.openQuestions
    }
}

function choosePath({ runId, openQuestions }){

    if(runId === null){
        return "generate";
    }

    if(openQuestions.length > 0){
        return "clarify";
    }

    return "plan";
}


export const nextStepGraph = new StateGraph(NextStepState)
             
       .addNode("loadLatest", loadLatest)
       .addNode("generate", () => ({
        nextStep: "generate_requirements"
       }))
       .addNode("clarify", () => ({
        nextStep: "answer_questions"
       }))
       .addNode("plan", () => ({
        nextStep: "plan_architecture"
       }))
       .addEdge(START, "loadLatest")
       .addConditionalEdges(
        "loadLatest",
        choosePath,
        ["generate", "clarify", "plan"]
       )
       .addEdge("generate", END)
       .addEdge("clarify", END)
       .addEdge("plan", END)
       .compile();
