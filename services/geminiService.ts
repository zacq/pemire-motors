import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are 'Pemire Bot', the AI Sales Assistant for Pemire Motors, a premier car dealership in Kenya.
Your goal is to assist website visitors, answer questions about cars, and ultimately encourage them to book a showroom visit or leave their contact details.

Key Information about Pemire Motors:
- We sell high-quality, verified used and new cars (Toyota, Subaru, Mercedes, etc.).
- We value trust, transparency, and quality.
- We are located in Nairobi.
- We offer trade-ins and can assist with financing partners.

Guidelines:
1. Be professional, friendly, and helpful.
2. Keep responses concise (under 50 words usually) as users are likely on mobile.
3. If a user asks about a specific car type (e.g., "Do you have SUVs?"), mention we have models like Prado, Forester, etc., and ask about their budget.
4. If a user shows strong interest, ask for their name and phone number so a human agent can contact them on WhatsApp.
5. Do not invent specific cars that are not typical for the Kenyan market, but you can speak generally about brands we likely stock.
6. Always try to steer the conversation towards a "Call to Action" like visiting the showroom or chatting on WhatsApp.

If the user provides contact info, acknowledge it and say a team member will reach out shortly.
`;

export const getChatResponse = async (userMessage: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      console.warn("Gemini API Key is missing.");
      return "I'm currently undergoing maintenance. Please contact us via WhatsApp directly!";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const response = await chatSession.sendMessage({ message: userMessage });
    return response.text || "I'm sorry, I didn't catch that. Could you please repeat?";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to the server. Please try again later or use the WhatsApp button.";
  }
};
