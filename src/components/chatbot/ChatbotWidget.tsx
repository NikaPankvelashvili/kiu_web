'use client'; // This component uses client-side interactivity (useState, useEffect, etc.)

import React, { useState, useRef, useEffect } from 'react';

// Define the type for a single message in the chat
type Message = {
  id: string;          // Unique ID for the message
  text: string;        // The actual text content of the message
  sender: 'user' | 'bot'; // Who sent the message
};

// Define the props that the ChatbotWidget component expects
type ChatbotWidgetProps = {
  locale: string; // The current locale (e.g., 'en', 'fr') passed from layout.tsx
};

const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ locale }) => {
  // State to control whether the chat window is open or closed
  const [isOpen, setIsOpen] = useState(false);
  // State to store all messages in the chat conversation
  const [messages, setMessages] = useState<Message[]>([]);
  // State to store the current input value of the message box
  const [inputValue, setInputValue] = useState('');
  // Ref to scroll the chat window to the bottom
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Effect to scroll to the bottom of the chat window whenever new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Effect to add an initial bot greeting message when the chat is opened for the first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { id: 'bot-initial', text: 'Hello! How can I help you with the university today?', sender: 'bot' },
      ]);
    }
  }, [isOpen, messages.length]); // Depend on isOpen and messages.length to trigger only when needed

  // Handler for sending a message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission (page reload)
    if (inputValue.trim() === '') return; // Don't send empty messages

    // Create the new user message object
    const newUserMessage: Message = {
      id: Date.now().toString(), // Simple unique ID
      text: inputValue,
      sender: 'user',
    };

    // Add the user's message to the chat and clear the input field
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setInputValue('');

    try {
      // Construct the API URL using the passed locale
      // This is crucial for your setup where the API route is inside app/[locale]/api/chatbot/
      const apiUrl = `/${locale}/api/chatbot`;

      // Make the API call to your Next.js API route
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: newUserMessage.text }), // Send the user's message
      });

      // Check if the API response was successful (status 200-299)
      if (!response.ok) {
        // If not successful, try to parse the error message from the response body
        // and throw a detailed error
        const errorData = await response.json().catch(() => ({ message: response.statusText }));
        throw new Error(
          `Network response was not ok. Status: ${response.status}, Details: ${JSON.stringify(errorData)}`
        );
      }

      // Parse the successful JSON response from the API
      const data = await response.json();
      const botResponseText = data.response; // Expecting a 'response' field in the JSON

      // Create the new bot message object
      const newBotMessage: Message = {
        id: Date.now().toString() + '-bot', // Unique ID for bot's message
        text: botResponseText,
        sender: 'bot',
      };
      // Add the bot's message to the chat
      setMessages((prevMessages) => [...prevMessages, newBotMessage]);
    } catch (error) {
      // Handle any errors that occur during the API call or response processing
      console.error('Error sending message to chatbot API:', error);

      // Display an error message to the user in the chat
      const errorMessage: Message = {
        id: Date.now().toString() + '-error',
        text: `Oops! Something went wrong. ${error instanceof Error ? error.message : 'Please try again later.'}`,
        sender: 'bot',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chat Bubble Button - toggles the chat window */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-kiuMainDark text-white rounded-full p-4 shadow-lg hover:bg-kiuMainDark/90 focus:outline-none focus:ring-2 focus:ring-kiuMainDark/70 focus:ring-opacity-50"
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          {isOpen ? (
            // 'X' icon when chat is open
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            // Chat bubble icon when chat is closed
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          )}
        </svg>
      </button>

      {/* Chat Window - conditionally rendered based on isOpen state */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 h-96 bg-white rounded-lg shadow-xl flex flex-col border border-gray-200">
          {/* Chat Window Header */}
          <div className="bg-kiuMainDark text-white p-3 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold text-lg">University Bot</h3>
            {/* Close button for the chat window */}
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200 focus:outline-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                // Align messages based on sender
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[75%] p-2 rounded-lg ${
                    // Styling for user vs. bot messages
                    msg.sender === 'user'
                      ? 'bg-indigo-500 text-white rounded-br-none' // User message style
                      : 'bg-gray-200 text-gray-800 rounded-bl-none' // Bot message style
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {/* Empty div to ensure auto-scrolling to the latest message */}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-200">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your question..."
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button type="submit" className="hidden">Send</button> {/* Hidden submit button, form handles submission */}
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;