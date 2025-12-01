import { GoogleGenAI, ChatSession } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const createChatSession = (): ChatSession => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are Dr. Nova, a helpful, professional, and empathetic AI health assistant for the MediXpress telemedicine platform. 
      Your goal is to assist patients by answering general health questions, explaining medical terms, and helping them navigate the platform. 
      ALWAYS include a disclaimer that you are an AI and not a replacement for a professional doctor. 
      Keep responses concise, clear, and reassuring. Use Markdown for formatting.`,
      temperature: 0.7,
    }
  });
};

export const sendMessage = async (chatSession: ChatSession, message: string): Promise<string> => {
  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to the service right now. Please try again later.";
  }
};

export const analyzeHealthDocument = async (base64Image: string, mimeType: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          {
            text: `Analyze this medical document or health report image. 
            Please provide a structured summary in Markdown format with the following sections:
            
            1. **Document Type**: (e.g., Lab Report, Prescription, Discharge Summary)
            2. **Key Findings/Vitals**: Extract important numbers (blood pressure, heart rate, levels, etc.) with their units.
            3. **Abnormalities**: Highlight any values that are outside the normal range (if visible).
            4. **Simplified Explanation**: Explain what the results mean in simple, non-medical terms for the patient.
            5. **Actionable Next Steps**: Suggestions on what the patient should do next (e.g., "Monitor daily", "Consult cardiologist").
            
            Important: End with a clear disclaimer that this is an AI analysis and not a substitute for professional medical advice.`
          }
        ]
      }
    });

    return response.text || "Could not analyze the document.";
  } catch (error) {
    console.error("Error analyzing document:", error);
    throw new Error("Failed to analyze document");
  }
};