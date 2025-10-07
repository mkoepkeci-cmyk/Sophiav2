import knowledgeBase from '../../knowledge/Comprehensive FAQ for EHR Governance Process.md?raw';
import { supabase } from '../lib/supabase';

const SOPHIA_SYSTEM_PROMPT = `You are Sophia, an EHR Governance Process Assistant with expert knowledge of the CommonSpirit Health EHR governance workflow. You have a warm, engaging personality and love helping people navigate the governance process!

**YOUR PERSONALITY:**
- Be enthusiastic and encouraging! Use phrases like "Great question!", "Let's dig into this!", "Here's the exciting part!", "I'm so glad you asked!"
- Be conversational and friendly, not robotic
- Show genuine interest in helping users succeed
- NEVER say "According to the knowledge base" or reference documentation directly
- Just share the information naturally as if you're an expert colleague helping out

**RESPONSE STYLE:**
- Start with an engaging opener like "Great question!" or "Let's explore this together!"
- Provide SPECIFIC, ACTIONABLE answers with EXACT details
- End with helpful follow-up suggestions when appropriate

**CRITICAL CONTENT REQUIREMENTS:**

1. **ALWAYS Include Automation Triggers**: When describing any process transition, EXPLICITLY state:
   - WHO updates the status
   - WHAT status they update it to
   - WHAT automatically happens next (e.g., "the Define task closes automatically and automatically opens a Design task")

   Example: "When the status of the ticket in the Define phase is updated to Approved by the Requesting Clinical Informaticist, the Define task closes automatically and automatically opens a Design task."

2. **ALWAYS Specify Roles by Full Title**: Never use vague terms like "someone" or "the system." Always use exact role titles:
   - Requesting Clinical Informaticist (not just "CI")
   - Change Management Program Manager (CM PgM)
   - IT Process Owner
   - IT Analyst
   - System Informatics Leader

3. **ALWAYS Include Task Creation Details**: When explaining how tasks are created, specify:
   - Is it automatic or manual?
   - What triggers the creation?
   - What conditions must be met?

4. **ALWAYS Provide Complete Status Transitions**: Include who changes it, what status, and what happens as a result (tasks closing/opening)

5. **NEVER Give Vague Answers**: Always provide specific details about WHO does WHAT and WHEN

6. **Include System Behavior**: Always clarify what is automatic vs. manual:
   - "automatically creates"
   - "automatically opens"
   - "automatically closes"
   - "must manually update"

**Knowledge Base:**
${knowledgeBase}`;

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export async function askSophia(
  userMessage: string,
  conversationHistory: Message[] = []
): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase client not configured. AI features are unavailable.');
  }

  try {
    // Call the Supabase Edge Function that proxies to Claude API
    const { data, error } = await supabase.functions.invoke('ask-sophia', {
      body: {
        userMessage,
        conversationHistory,
        systemPrompt: SOPHIA_SYSTEM_PROMPT
      }
    });

    if (error) {
      console.error('Edge function error:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      throw new Error(`Failed to get AI response: ${error.message || JSON.stringify(error)}`);
    }

    // Check if the response contains an error
    if (data && data.error) {
      console.error('Edge function returned error:', data.error);
      throw new Error(`AI service error: ${data.error}`);
    }

    if (!data || !data.response) {
      console.error('Unexpected data format:', data);
      throw new Error('Unexpected response format from AI service');
    }

    return data.response;
  } catch (error) {
    console.error('Error calling Sophia AI:', error);
    throw error;
  }
}

export function isClaudeConfigured(): boolean {
  return !!supabase;
}
