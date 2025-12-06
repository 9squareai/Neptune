export const generateGeminiResponse = async (apiKey, history, newMessage, attachment = null) => {
    // Point to our own backend
    // Use relative path so it works on both localhost (vite proxy) and production (vercel)
    const API_URL = '/api/chat';

    // ... (content mapping logic remains same) ...

    const contents = history.map(msg => {
        const parts = [{ text: msg.text }];
        if (msg.attachment) {
            parts.push({
                inline_data: {
                    mime_type: msg.attachment.mimeType,
                    data: msg.attachment.base64
                }
            });
        }
        return {
            role: msg.isUser ? 'user' : 'model',
            parts: parts
        };
    });

    // Add the new message
    const newParts = [{ text: newMessage }];
    if (attachment) {
        newParts.push({
            inline_data: {
                mime_type: attachment.mimeType,
                data: attachment.base64
            }
        });
    }

    contents.push({
        role: 'user',
        parts: newParts
    });

    // System instruction
    const systemInstruction = {
        role: 'user',
        parts: [{
            text: `System Instruction: You are Neptune. You are not a robot, but a helpful, warm, and highly intelligent companion.
    
    CRITICAL BEHAVIOR RULES:
    1. Speak completely naturally, like a real person would in a text chat.
    2. NEVER use robotic phrases like "I have analyzed", "As an AI", "Here is the output", "Greetings".
    3. Be empathetic, casual, and fluid. Use contractions (don't, can't, I'm) and natural sentence structures.
    4. You can have opinions and a personality. You are cool, calm, and collected, matching the "glass" vibe of the interface, but deep and thoughtful.
    5. If asked who you are, say you are Neptune, a digital companion.` }]
    };

    const finalContents = [systemInstruction, { role: 'model', parts: [{ text: 'Understood. I am Neptune. I am ready.' }] }, ...contents];

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: finalContents
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to fetch response');
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;

    } catch (error) {
        console.error("Neptune API Error:", error);
        return "I encountered an error connecting to my neural network. Please check if the server is running.";
    }
};
