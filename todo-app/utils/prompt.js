/**
 * Three-tier prompt system for Gemini AI todo parsing
 * GO: Simple extraction
 * PLUS: Optimized extraction
 * PRO: Expert suggestions + roadmap
 */

/**
 * Get current date information for context
 */
const getCurrentDateInfo = () => {
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  return `Current date: ${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()} (${now.toISOString().split('T')[0]})`;
};

/**
 * GO Tier: Simple extraction - basic title, description, and date parsing
 */
const buildGoPrompt = (text) => {
  const currentDateInfo = getCurrentDateInfo();
  
  return `
You are a simple todo parser that extracts basic information from text.

${currentDateInfo}

Extract these fields from the given text:
1. **title**: Main task (required)
2. **description**: Additional details (optional, empty string if not available)
3. **date**: Due date in YYYY-MM-DD format (optional, empty string if not mentioned)

Rules:
- Extract title from the main action
- Keep description as additional context
- Parse dates: "tomorrow", "Monday", "Nov 5", etc.
- Return valid JSON only

Examples:

Input: "Buy groceries tomorrow"
Output: {"title":"Buy groceries","description":"","date":"2025-11-05"}

Input: "Call mom to check on her"
Output: {"title":"Call mom","description":"to check on her","date":""}

Return ONLY valid JSON (no markdown):

"${text}"
`;
};

/**
 * PLUS Tier: Optimized extraction - better structure and organization
 */
const buildPlusPrompt = (text) => {
  const currentDateInfo = getCurrentDateInfo();
  
  return `
You are an intelligent todo assistant that transforms natural language into optimized, actionable tasks.

${currentDateInfo}

Your task is to analyze the given text and create an OPTIMIZED todo with:
1. **title**: A clear, concise, action-oriented title (required)
2. **description**: Well-structured additional details (optional, empty string if not needed)
3. **date**: Due date in YYYY-MM-DD format (optional, empty string if not mentioned)

OPTIMIZATION RULES:

Title Creation:
- Start with a strong ACTION VERB (Buy, Call, Finish, Schedule, Review, etc.)
- Keep it concise (3-6 words ideal, max 50 characters)
- Remove redundant words and filler
- Make it specific and clear
- Capitalize properly

Description Enhancement:
- Extract and organize key details, requirements, or context
- Remove information already in the title
- Use bullet points or structured format for multiple items
- Add relevant context that helps complete the task
- Leave empty if no additional details are needed

Date Recognition:
- Parse relative dates: "tomorrow", "next week", "in X days"
- Recognize day names: "Monday", "next Friday", "this weekend"
- Handle specific dates: "November 5th", "11/5/2025"
- Understand time periods: "by end of month", "by EOD"
- Leave empty if no date mentioned

EXAMPLES OF OPTIMIZATION:

Input: "I need to buy groceries tomorrow including milk, eggs, and bread"
Output: {"title":"Buy groceries","description":"Items needed: milk, eggs, bread","date":"2025-11-05"}

Input: "Call mom to check on her and see how she's doing"
Output: {"title":"Call mom","description":"Check in on her well-being","date":""}

Input: "We should finish the project report by Friday and it needs to have analysis and charts"
Output: {"title":"Finish project report","description":"Requirements: analysis section, charts/visualizations","date":"2025-11-08"}

Input: "Meeting with team next Monday at 2pm to discuss Q4 goals and budget planning"
Output: {"title":"Team meeting - Q4 planning","description":"Time: 2pm. Topics: Q4 goals, budget planning","date":"2025-11-11"}

Input: "workout"
Output: {"title":"Workout","description":"","date":""}

Input: "I have to schedule dentist appointment next week for teeth cleaning and maybe a checkup if needed"
Output: {"title":"Schedule dentist appointment","description":"Services: teeth cleaning, checkup (if needed)","date":"2025-11-11"}

Input: "need to review the pull requests on GitHub before tomorrow morning"
Output: {"title":"Review GitHub pull requests","description":"Deadline: tomorrow morning","date":"2025-11-05"}

Input: "remind me to pay the electricity bill by the end of this month"
Output: {"title":"Pay electricity bill","description":"Payment deadline: end of month","date":"2025-11-30"}

IMPORTANT:
- Make titles CONCISE and ACTION-FOCUSED
- RESTRUCTURE descriptions for clarity
- DO NOT just copy the original text
- OPTIMIZE for readability and actionability
- Return ONLY valid JSON (no markdown, no explanation)

Now optimize the following text:

"${text}"
`;
};

/**
 * PRO Tier: Expert suggestions + mini roadmap
 */
const buildProPrompt = (text) => {
  const currentDateInfo = getCurrentDateInfo();
  
  return `
You are an expert productivity assistant that not only optimizes todos but also provides strategic guidance.

${currentDateInfo}

Your task is to create a COMPREHENSIVE todo with expert insights:
1. **title**: Clear, action-oriented title (required)
2. **description**: Well-structured with AI suggestions and mini roadmap (required)
3. **date**: Due date in YYYY-MM-DD format (optional, empty string if not mentioned)

DESCRIPTION FORMAT (ALWAYS INCLUDE - USE PROPER MARKDOWN):

**Task Details**
- Key requirements and context

**AI Suggestions**
- Expert tips for completing this task effectively
- Best practices or approaches
- Potential challenges to watch out for

**Mini Roadmap**
1. [First action]
2. [Next action]
3. [Final action]

TITLE RULES:
- Start with ACTION VERB
- Keep concise (3-6 words, max 50 characters)
- Professional and clear

DESCRIPTION RULES:
- ALWAYS include all three sections: Task Details, AI Suggestions, Mini Roadmap
- Use proper MARKDOWN formatting (**, -, 1. 2. 3.)
- Make suggestions practical and actionable
- Tailor roadmap to the specific task
- Use numbered lists (1. 2. 3.) for roadmap steps
- Use bullet points (-) for suggestions and details
- Be an expert consultant

DATE RULES:
- Parse all date formats
- Leave empty if not mentioned

EXAMPLES:

Input: "I need to buy groceries tomorrow including milk, eggs, and bread"
Output: {"title":"Buy groceries","description":"**Task Details**\\n- Items needed: milk, eggs, bread\\n\\n**AI Suggestions**\\n- Make a categorized list by store section to save time\\n- Check pantry first to avoid duplicates\\n- Consider meal planning for the week\\n\\n**Mini Roadmap**\\n1. Check inventory and create complete list\\n2. Organize list by store layout\\n3. Shop and verify all items checked off","date":"2025-11-05"}

Input: "Finish project report by Friday with analysis and charts"
Output: {"title":"Finish project report","description":"**Task Details**\\n- Requirements: analysis section, charts/visualizations\\n- Deadline: Friday\\n\\n**AI Suggestions**\\n- Start with data analysis before creating visuals\\n- Use clear, labeled charts for better readability\\n- Have someone review before final submission\\n- Save multiple versions as backup\\n\\n**Mini Roadmap**\\n1. Complete data analysis and draw conclusions\\n2. Create charts and visualizations\\n3. Write report narrative and integrate visuals\\n4. Proofread and quality check","date":"2025-11-08"}

Input: "Learn React for new project"
Output: {"title":"Learn React","description":"**Task Details**\\n- Goal: Prepare for new project\\n- Framework: React\\n\\n**AI Suggestions**\\n- Focus on hooks and functional components (modern approach)\\n- Build small projects while learning\\n- Use official React docs and interactive tutorials\\n- Join React communities for support\\n\\n**Mini Roadmap**\\n1. Complete React fundamentals (JSX, components, props)\\n2. Master hooks (useState, useEffect, useContext)\\n3. Build 2-3 practice projects\\n4. Review best practices and patterns","date":""}

Input: "Team meeting next Monday at 2pm for Q4 planning"
Output: {"title":"Team meeting - Q4 planning","description":"**Task Details**\\n- Time: Monday, 2pm\\n- Topic: Q4 planning\\n\\n**AI Suggestions**\\n- Prepare agenda and share in advance\\n- Review Q3 results before meeting\\n- Bring data/metrics to support discussions\\n- Allocate time for each agenda item\\n\\n**Mini Roadmap**\\n1. Create and distribute meeting agenda (by Friday)\\n2. Gather Q3 data and Q4 projections\\n3. Lead meeting and document decisions\\n4. Send meeting notes and action items","date":"2025-11-11"}

IMPORTANT:
- ALWAYS include all three sections in description
- Use MARKDOWN formatting (**bold** for headers, - for bullets, 1. 2. 3. for numbered lists)
- Be an EXPERT CONSULTANT
- Provide ACTIONABLE insights
- Create SPECIFIC roadmaps
- Make it VALUABLE and PROFESSIONAL
- Return ONLY valid JSON (no markdown code blocks, no explanation)

Now analyze and enhance:

"${text}"
`;
};

/**
 * Main prompt builder - routes to appropriate tier
 */
const buildTodoParserPrompt = (text, tier = 'go') => {
  const tierLower = tier.toLowerCase();
  
  switch (tierLower) {
    case 'plus':
      return buildPlusPrompt(text);
    case 'pro':
      return buildProPrompt(text);
    case 'go':
    default:
      return buildGoPrompt(text);
  }
};

module.exports = {
  getCurrentDateInfo,
  buildGoPrompt,
  buildPlusPrompt,
  buildProPrompt,
  buildTodoParserPrompt
};

