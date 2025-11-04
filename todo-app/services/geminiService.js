const { GoogleGenerativeAI } = require('@google/generative-ai');
const { buildTodoParserPrompt } = require('../utils/prompt.js');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyC1Wq7USgvX2kK1uhpUYMTAsM9DLVu0J8Q");

/**
 * Parse natural language text into structured todo data using Gemini AI
 * @param {string} text - The natural language text to parse
 * @param {string} tier - Prompt tier: 'go', 'plus', or 'pro' (default: 'go')
 * @returns {Promise<{title: string, description: string, date: string}>}
 */
async function parseTodoWithAI(text, tier = 'go') {
  try {
    // Get the Gemini model
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    // Build the prompt using the centralized prompt builder from prompt.ts
    // tier: 'go' (simple), 'plus' (optimized), 'pro' (expert + roadmap)
    const prompt = buildTodoParserPrompt(text, tier);

    // Generate content
    const result = await model.generateContent(prompt);
    const response = result.response;
    const responseText = response.text();

    // Clean up response - remove markdown code blocks if present
    let cleanedResponse = responseText.trim();
    cleanedResponse = cleanedResponse.replace(/```json\n?/g, '');
    cleanedResponse = cleanedResponse.replace(/```\n?/g, '');
    cleanedResponse = cleanedResponse.trim();

    // Parse JSON response
    const parsedTodo = JSON.parse(cleanedResponse);

    // Validate required fields
    if (!parsedTodo.title) {
      throw new Error('AI failed to extract a title from the text');
    }

    // Ensure all fields exist
    return {
      title: parsedTodo.title || '',
      description: parsedTodo.description || '',
      date: parsedTodo.date || ''
    };
  } catch (error) {
    console.error('Error parsing todo with AI:', error);
    
    // Fallback: use the text as title if AI fails
    return {
      title: text.substring(0, 100),
      description: '',
      date: ''
    };
  }
}

module.exports = { parseTodoWithAI };

