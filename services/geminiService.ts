
import { GoogleGenAI, Type, Chat } from "@google/genai";
import type { EvaluationFramework, GeneratedQuestions } from "../types";

// FIX: Initialize GoogleGenAI with process.env.API_KEY directly as per guidelines.
// The key's availability is handled externally and is a hard requirement.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const chatModelName = 'gemini-2.5-flash';

const singleQuestionSchema = {
  type: Type.OBJECT,
  properties: {
    category: {
      type: Type.STRING,
      description: "The category from the evaluation framework this question relates to. Must be one of: 'Critical (Non-Negotiable)', 'Important (High Priority)', 'Desirable (Nice to Have)', or 'Red Flags (Automatic Disqualifiers)'."
    },
    question: {
      type: Type.STRING,
      description: "The generated interview question."
    },
    cv_context: {
      type: Type.STRING,
      description: "The specific text snippet from the CV that this question is based on."
    },
  },
  required: ["category", "question", "cv_context"],
};

const technicalQuestionSchema = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "A technical question based on the CV's content."
    },
    answer: {
      type: Type.STRING,
      description: "A correct and concise answer to the technical question for the interviewer's reference."
    }
  },
  required: ["question", "answer"],
};

const codingChallengeSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A brief title for the coding challenge."
    },
    description: {
      type: Type.STRING,
      description: "A detailed description of the coding challenge."
    }
  },
  required: ["title", "description"],
};

const questionSchema = {
    type: Type.OBJECT,
    properties: {
        backendQuestions: {
            type: Type.ARRAY,
            description: "An array of behavioral interview questions related to backend development, based on the evaluation framework.",
            items: singleQuestionSchema
        },
        frontendQuestions: {
            type: Type.ARRAY,
            description: "An array of behavioral interview questions related to frontend development, based on the evaluation framework.",
            items: singleQuestionSchema
        },
        technicalQuestions: {
            type: Type.ARRAY,
            description: "An array of technical questions based on the technologies mentioned in the CV, complete with answers for the interviewer.",
            items: technicalQuestionSchema,
        },
        codingChallenges: {
            type: Type.ARRAY,
            description: "An array of 1-2 relevant coding challenges for the candidate.",
            items: codingChallengeSchema,
        }
    },
    required: ['backendQuestions', 'frontendQuestions', 'technicalQuestions', 'codingChallenges']
};


export const generateInterviewQuestions = async (
  cvText: string,
  framework: EvaluationFramework
): Promise<GeneratedQuestions> => {
  const frameworkString = JSON.stringify(framework, null, 2);
  const prompt = `
    You are an expert technical recruiter preparing to interview a candidate for a full-stack role with a focus on Django for the backend and React for the frontend. Your task is to generate a comprehensive set of interview questions based on the candidate's CV and a specific evaluation framework.

    **Target Role:**
    - Backend: Django
    - Frontend: React

    **Evaluation Framework (for Behavioral Questions):**
    ${frameworkString}

    **Candidate's CV:**
    \`\`\`
    ${cvText}
    \`\`\`

    **Instructions:**
    Generate a JSON object with four distinct sections:

    1.  **\`backendQuestions\` & \`frontendQuestions\` (Behavioral):**
        *   Thoroughly analyze the provided CV against the target role (Django/React) and the evaluation framework.
        *   Generate two distinct sets of behavioral questions: one for 'backend' and one for 'frontend'.
        *   **Technology Adaptation:** Adapt questions based on the technologies listed. If Django/React are not present, focus on the frameworks that are, relating them back to general backend/frontend principles.
        *   Each question MUST be based on a specific skill, project, or statement from the CV and map to a category in the evaluation framework. For each question, identify the exact text snippet from the CV that prompted it.

    2.  **\`technicalQuestions\` (With Answers):**
        *   Generate a list of technical questions based on the technologies listed in the CV.
        *   For each technical question, you MUST provide a concise and accurate answer. This is for the interviewer's reference.
        *   Cover topics like language specifics (Python/JavaScript), framework internals (Django/React), database concepts, API design, etc., as relevant to the CV.

    3.  **\`codingChallenges\`:**
        *   Generate 1-2 small coding challenges suitable for a live coding session.
        *   The challenges must be relevant to the candidate's skills (e.g., a Django model problem, a React component task).
        *   Provide a clear title and a description of the problem to solve.

    4.  **Final Output:**
        *   Return your output as a single JSON object with the four keys: \`backendQuestions\`, \`frontendQuestions\`, \`technicalQuestions\`, and \`codingChallenges\`.
        *   If no relevant questions can be generated for a section, return an empty array for that key.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: questionSchema,
      temperature: 0.5,
    },
  });

  const jsonText = response.text.trim();
  try {
    const parsedJson = JSON.parse(jsonText);
     if (typeof parsedJson.backendQuestions === 'undefined' || typeof parsedJson.frontendQuestions === 'undefined') {
        console.error("Invalid JSON structure received:", parsedJson);
        throw new Error("Received an invalid JSON structure from the AI.");
    }
    return parsedJson as GeneratedQuestions;
  } catch (error) {
    console.error("Failed to parse Gemini response:", jsonText);
    throw new Error("Received an invalid JSON response from the AI.");
  }
};


export const startChatWithCV = (cvText: string): Chat => {
  return ai.chats.create({
    model: chatModelName,
    config: {
      systemInstruction: `You are a helpful assistant for a hiring manager. You have been provided with a candidate's CV. Your role is to answer the hiring manager's questions about the CV accurately and concisely. Base your answers solely on the information provided in the CV text. If the information is not in the CV, say so. Here is the CV: \n\n${cvText}`,
    },
  });
};