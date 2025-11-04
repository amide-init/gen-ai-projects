const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyC1Wq7USgvX2kK1uhpUYMTAsM9DLVu0J8Q");

async function parseTodoWithAI(text) {
  try {
    // Get the Gemini model
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    // Get current date info for context
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const currentDateInfo = `Current date: ${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()} (${now.toISOString().split('T')[0]})`;

    // Build the prompt
    const prompt = `
You are a helpful assistant that extracts todo information from natural language text.

${currentDateInfo}

Your task is to analyze the given text and extract:
1. **title**: A concise, clear title for the todo (required)
2. **description**: Additional details or context (optional, empty string if not available)
3. **date**: Due date in YYYY-MM-DD format (optional, empty string if not mentioned)

Rules for extraction:
- The title should be a short, actionable phrase (max 100 characters)
- The description should contain any additional details, context, or notes
- For dates, recognize various formats like:
  - "tomorrow", "next week", "in 3 days"
  - "on Monday", "next Friday"
  - "November 5th", "11/5/2025"
  - "by end of month"
- If no specific date is mentioned, leave the date field as an empty string
- Always return valid JSON with exactly these three fields: title, description, date
- Be smart about inferring the main action as the title
- If the text is very short (1-3 words), use it as the title with empty description

Examples:

Input: "Buy groceries tomorrow including milk, eggs, and bread"
Output: {"title":"Buy groceries","description":"Including milk, eggs, and bread","date":"2025-11-05"}

Input: "Call mom"
Output: {"title":"Call mom","description":"","date":""}

Input: "Finish project report by Friday with analysis and charts"
Output: {"title":"Finish project report","description":"With analysis and charts","date":"2025-11-08"}

Input: "Meeting with team next Monday at 2pm to discuss Q4 goals"
Output: {"title":"Meeting with team","description":"At 2pm to discuss Q4 goals","date":"2025-11-11"}

Input: "workout"
Output: {"title":"Workout","description":"","date":""}

Now parse the following text and return ONLY valid JSON (no markdown, no explanation):

"${text}"
`;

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

