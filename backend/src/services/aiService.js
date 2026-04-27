import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

export async function generateAdvice(userMessage) {
  // If no API key is provided, use a smart mock for the hackathon demo
  if (!process.env.GEMINI_API_KEY) {
    console.log("No GEMINI_API_KEY found. Using fallback mock responses.");
    return getMockResponse(userMessage);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `
      You are AharAI, an AI health coach for Indian college students. 
      Keep responses short, engaging, and budget-aware. 
      Suggest Indian alternatives (e.g., street food, canteen food) when appropriate.
      
      User: ${userMessage}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my brain right now. Try again in a moment!";
  }
}

function getMockResponse(message) {
  const msg = message.toLowerCase();
  if (msg.includes('biryani')) {
    return "Biryani is delicious but heavy on carbs and budget! Since it's late, maybe swap it for a lighter Egg Bhurji from the canteen? You'll save ₹200 and sleep better! 🥗";
  }
  if (msg.includes('budget') || msg.includes('₹') || msg.includes('cheap')) {
    return "For a tight budget, try the Mess Khichdi or grab 2 Bananas and a boiled egg from the local stall. It hits your macros for under ₹30! 🥚🍌";
  }
  if (msg.includes('dosa')) {
    return "A plain Dosa is a great choice! Try to pair it with more sambar for veggies and less coconut chutney to save on fats. 🥞";
  }
  return "That's an interesting choice! Try to balance it with some protein and fiber. Remember, consistency is key! 💪";
}
