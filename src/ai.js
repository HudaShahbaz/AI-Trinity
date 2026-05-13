import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCgZJueta2YOIFOC3fbBaySL3Sak8tigpU_HERE");

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash"
});

export const askAI = async (message) => {
  const prompt = `
  You are AtomLearn AI Assistant for Atomcamp's Smart Adaptive LMS.

  Your job:
  - recommend courses
  - guide students
  - explain weak topics simply
  - personalize learning
  - motivate students

  Student message:
  ${message}
  `;

  const result = await model.generateContent(prompt);

  return result.response.text();
};