
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

if (!GOOGLE_API_KEY) {
  console.error("GOOGLE_API_KEY is not set in environment variables.");
}

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY || ''); 

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    console.log("Chatbot API received message:", message);

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const chat = model.startChat({
      history: [
        { 
          role: "user",
          parts: [{ text: "Hello, tell me about the university admissions process." }],
        },
        {
          role: "model",
          parts: [{ text: "The university admissions process requires specific documents..." }],
         },
      ],
      generationConfig: {
        maxOutputTokens: 200,
      },
    });

   const result = await chat.sendMessage([
      { text: message }
    ]);
    const responseText = result.response.text();

    return NextResponse.json({ response: responseText });

  } catch (error) {
    console.error('ERROR in /api/chatbot route:', error);
    //in the case that we cannot provide the actual response from ai , because we did not have subscription to get the tocken out of it, this is what we will return.
    return NextResponse.json({ error: 'Failed to get a response from the AI. Please check server logs for details.' }, { status: 500 });
  }
}