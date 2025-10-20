// app/[locale]/api/chatbot/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai'; // Import the SDK

// Get your API key from environment variables
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
  console.error("GOOGLE_API_KEY is not set in environment variables.");
  // You might want to throw an error or handle this more gracefully in production
}

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY || ''); // Initialize Gemini

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    console.log("Chatbot API received message:", message);

    // --- GEMINI INTEGRATION ---
    const model = genAI.getGenerativeModel({ model: "gemini-pro" }); // Or another model
    const chat = model.startChat({
      history: [
        // You can preload chat history here if you want to maintain context
        // { role: "user", parts: "Hello, tell me about the university." },
        // { role: "model", parts: "Our university is a leading institution..." },
      ],
      generationConfig: {
        maxOutputTokens: 200, // Limit response length
      },
    });

    const result = await chat.sendMessage(message);
    const responseText = result.response.text();
    // --- END GEMINI INTEGRATION ---

    return NextResponse.json({ response: responseText });

  } catch (error) {
    console.error('ERROR in /api/chatbot route:', error);
    // Provide a more informative error message to the client
    return NextResponse.json({ error: 'Failed to get a response from the AI. Please check server logs for details.' }, { status: 500 });
  }
}