import { useState, useRef, useEffect } from 'react';
import { Send, X, Loader2 } from 'lucide-react';
import { phasesData } from '../data/phasesData';
import { askSophia, isClaudeConfigured } from '../services/claudeService';
import { logQuestion } from '../services/analyticsService';
import { analyzeGovernanceType, governanceTypeGuidance } from '../utils/governanceTypeHelper';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface SophiaChatProps {
  onClose: () => void;
}

export function SophiaChat({ onClose }: SophiaChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Sophia, your EHR Process Navigator assistant. Ask me anything about the governance process, like 'What happens at Review?' or 'How do I submit a Business Case?'"
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useClaudeAI, setUseClaudeAI] = useState(isClaudeConfigured());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const answerQuestion = (question: string): string => {
    const lowerQuestion = question.toLowerCase();
    const phases = Object.values(phasesData);

    // Handle greetings and personal messages - Don't give governance info
    const greetingPatterns = [
      /^(hi|hello|hey|good morning|good afternoon|good evening)/i,
      /my name is/i,
      /i am |i'm /i,
      /^(thanks|thank you|thx)/i,
      /^(ok|okay|sure|cool|great)/i
    ];

    if (greetingPatterns.some(pattern => pattern.test(lowerQuestion))) {
      return "Hello! I'm here to help with EHR governance process questions. Ask me about phases, meetings, statuses, responsibilities, or which governance pathway is right for your request!";
    }

    // Question: Governance Type Selection
    if (lowerQuestion.includes('governance type') || lowerQuestion.includes('which pathway') || lowerQuestion.includes('full governance') || lowerQuestion.includes('governance templated')) {
      if (lowerQuestion.includes('difference') || lowerQuestion.includes('compare') || lowerQuestion.includes('comparison')) {
        return "**Full Governance vs Governance Templated:**\n\n🟠 **Full Governance** (weeks to months):\n• All phases: Submit → Review → Approve (if needed) → Design → Build → Launch\n• Includes Governance Review Meeting\n• Required for new enhancements, practice changes, enterprise-wide initiatives\n\n🟢 **Governance Templated** (days to weeks):\n• Fast track: Submit → Design → Build → Launch\n• Bypasses Governance Review\n• For pre-approved items: Pre-Approved Guidelines, Radiology/Lab templates, Pharmacy maintenance\n\n💡 When in doubt, choose Full Governance!";
      }

      if (lowerQuestion.includes('how do i choose') || lowerQuestion.includes('which should i') || lowerQuestion.includes('help me decide')) {
        return "**Choosing Your Governance Pathway:**\n\n✅ Choose **Governance Templated** if:\n• Request is Pre-Approved\n• Radiology or Lab maintenance\n• Pharmacy maintenance\n• Routine maintenance with pre-approval\n\n✅ Choose **Full Governance** if:\n• New or not previously approved\n• Practice changes\n• Impacts multiple regions/markets\n• Requires Service Line review\n• Enterprise-wide policy/initiative\n• **When unsure - default to Full Governance**\n\nDescribe your request and I can help analyze which pathway fits best!";
      }

      return "I can help you understand governance pathways! Ask me:\n• 'What's the difference between Full Governance and Governance Templated?'\n• 'How do I choose the right pathway?'\n• Or describe your request and I'll suggest which pathway might fit!";
    }

    // Analyze request description for governance type
    if (lowerQuestion.includes('my request is') || lowerQuestion.includes('i need to') || lowerQuestion.includes('i want to') ||
        (lowerQuestion.includes('request') && (lowerQuestion.includes('update') || lowerQuestion.includes('change') ||
         lowerQuestion.includes('add') || lowerQuestion.includes('create')))) {
      const analysis = analyzeGovernanceType(question);

      if (analysis.suggestedType !== 'unclear') {
        const pathway = analysis.suggestedType === 'templated' ? '🟢 Governance Templated' : '🟠 Full Governance';
        const guidance = governanceTypeGuidance[analysis.suggestedType];

        return `Based on your description, I'd suggest the **${pathway}** pathway.\n\n${analysis.reasoning}\n\n**${guidance.title}:**\n• Timeline: ${guidance.timeline}\n• Phases: ${guidance.phases.join(' → ')}\n${analysis.suggestedType === 'templated' ? '• Benefits: ' + governanceTypeGuidance.templated.keyBenefits.join(', ') : ''}\n\n💡 Confidence: ${analysis.confidence.toUpperCase()}\n\nWould you like more details about this pathway?`;
      }

      return analysis.reasoning + "\n\nCan you tell me more about whether this request is:\n• In Pre-Approved Guidelines or EPSR list?\n• A new enhancement or routine maintenance?\n• Impacting multiple regions or just one?";
    }

    // Question: Who updates [something]
    if (lowerQuestion.includes('who updates') || lowerQuestion.includes('who changes')) {
      if (lowerQuestion.includes('prioritization') || lowerQuestion.includes('priority')) {
        return "The **Program Manager** updates status after the Governance Review Meeting. They document any priority ranking and update the status based on the committee's decision.";
      }
      if (lowerQuestion.includes('status')) {
        return "Status updates depend on the phase:\n\n• **Submit**: Enterprise Leader updates to 'Approved' after internal review\n• **Review**: Program Manager updates after Governance Review Meeting\n• **Approve**: You (CI) updates after Service Line approval (if needed)\n• **Design**: You (CI) or IT updates as design progresses\n• **Build & Launch**: IT updates to 'Testing', validators update when complete";
      }
    }

    // Question: What happens at [meeting]
    if (lowerQuestion.includes('what happens at') || lowerQuestion.includes('what is')) {
      if (lowerQuestion.includes('governance review') || lowerQuestion.includes('review meeting') || lowerQuestion.includes('initial review') || lowerQuestion.includes('priority review')) {
        return "**Governance Review Meeting** is where the committee evaluates your request. The Program Manager presents your Business Case for review. Outcomes can be:\n\n✅ **Ready for Design** - Approved to move forward\n⚠️ **Further Review Needed** - Submit Task reopens for additional information\n❌ **Dismissed** - Request rejected\n🔄 **Needs Approval** - Requires Service Line approval first";
      }
      if (lowerQuestion.includes('service line') || lowerQuestion.includes('approval meeting')) {
        return "**Service Line Approval** happens during the Approve phase (if required). You work with Service Line representatives to get approval for practice changes or clinical initiatives. Once approved, your request moves to Design.";
      }
    }

    // Question: How am I notified / How do I know
    if (lowerQuestion.includes('how am i notified') || lowerQuestion.includes('how do i know') || lowerQuestion.includes('notification')) {
      if (lowerQuestion.includes('review') || lowerQuestion.includes('priorit')) {
        return "You'll be notified about review decisions through:\n\n📧 **Email**: When Program Manager adds your request to Review Meeting agenda\n🔄 **Status Change**: After Governance Review Meeting, status updates in ALM\n💡 **Manual Check**: Search your Request number in ALM anytime";
      }
      return "Notifications vary by phase but typically include:\n\n📧 Email notifications at key milestones\n🔄 Status changes in ALM\n⏭️ Automatic task creation when moving to next phase\n💡 You can always search your Request number in ALM to check current status";
    }

    // Question: What does [status] mean
    if (lowerQuestion.includes('further review needed') || lowerQuestion.includes('further review')) {
      return "**'Further Review Needed'** means additional information is required. This happens at the Governance Review Meeting when the committee needs more details about your request.\n\n📋 Your Submit Task reopens so you can provide additional information\n🔄 Once updated, your request goes back to the Review Meeting agenda\n\nProvide the requested information and update your Business Case documentation.";
    }
    if (lowerQuestion.includes('dismissed')) {
      return "**'Dismissed'** means your request has been rejected. This can happen at:\n\n• **Governance Review Meeting**: Request doesn't align with governance criteria\n• **Service Line Approval**: No sponsorship for the initiative\n\nThe request closes permanently when dismissed.";
    }
    if (lowerQuestion.includes('ready for design')) {
      return "**'Ready for Design'** means your request has been approved at the Governance Review Meeting! Next steps:\n\n✅ Review Task closes\n✅ Design Task automatically opens\n🎨 Time to schedule design sessions with IT and stakeholders";
    }

    // Removed broad phase matching - was returning 500-line descriptions inappropriately

    // Question: Who is responsible
    if (lowerQuestion.includes('responsible') || lowerQuestion.includes('who does')) {
      if (lowerQuestion.includes('design')) {
        return "**Design Phase Responsibilities**:\n\n👤 **You (CI)**: Lead design sessions, document decisions, identify validators\n💻 **IT Applications Engineer**: Participates in design, completes technical specs\n🏢 **Regional CIs**: Attend sessions for their region";
      }
      return "Responsibilities vary by phase. The main roles are:\n\n👤 **Clinical Informaticist (CI)**: Leads the request through all phases\n💼 **Program Manager**: Manages Governance Review Meeting\n💻 **IT**: Builds and deploys changes\n🏥 **Enterprise Leader**: Approves Business Case during Submit\n✅ **Validators**: Test builds in non-prod and prod";
    }

    // Question: Effort scoring
    if (lowerQuestion.includes('effort scoring') || lowerQuestion.includes('effort score')) {
      return "**Effort Scoring** may be part of the Review preparation:\n\n• Helps the committee understand resource requirements\n• CI and IT may complete scoring sections as needed\n• Information feeds into the Governance Review Meeting discussion";
    }

    // Question: Validators
    if (lowerQuestion.includes('validator') || lowerQuestion.includes('validation')) {
      return "**Validators** are identified during the Design phase:\n\n✅ They test in non-prod when Status = 'Testing'\n✅ They test in production after deployment\n✅ The FINAL validator updates status to 'Validated Successfully'\n\nChoose validators with: access to affected environment, workflow knowledge, and testing ability.";
    }

    // Question: Request number
    if (lowerQuestion.includes('dmnd') || lowerQuestion.includes('demand number') || lowerQuestion.includes('request number')) {
      return "Your **Request number** is created automatically when you submit the Business Case. You'll receive it via email confirmation. Use it to:\n\n🔍 Search for your request in ALM\n📁 Name your workspace folder: 'REQ####### Title'\n📊 Track progress through all phases";
    }

    // Generic search through phase data
    for (const phase of phases) {
      // Check troubleshooting
      for (const item of phase.troubleshooting) {
        if (item.problem.toLowerCase().includes(lowerQuestion.slice(0, 20)) ||
            lowerQuestion.includes(item.problem.toLowerCase().slice(0, 20))) {
          return `**Problem**: ${item.problem}\n\n**Solution**: ${item.solution}${item.contactRole ? `\n\n📞 Contact: ${item.contactRole}` : ''}`;
        }
      }
    }

    // Default response
    return "I can help you with questions like:\n\n• 'What happens at the Governance Review Meeting?'\n• 'How do I submit a Business Case?'\n• 'What does Further Review Needed mean?'\n• 'Who is responsible for design?'\n• 'How am I notified about decisions?'\n\nTry asking about specific phases, meetings, statuses, or roles!";
  };

  const handleSend = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: inputMessage };
    const currentInput = inputMessage;

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      let answer: string;

      // Always check if Claude is configured (in case .env was updated)
      const claudeIsConfigured = isClaudeConfigured();
      console.log('Claude configured:', claudeIsConfigured, 'useClaudeAI state:', useClaudeAI);

      if (claudeIsConfigured) {
        // Use Claude AI for enhanced responses
        console.log('Using Claude AI for response');
        const conversationHistory = messages.slice(1); // Exclude initial greeting
        answer = await askSophia(currentInput, conversationHistory);

        // Enable Claude AI for future messages if it worked
        if (!useClaudeAI) {
          setUseClaudeAI(true);
        }
      } else {
        // Fallback to pattern matching
        console.log('Using pattern matching fallback');
        answer = answerQuestion(currentInput);
        // Simulate network delay for consistency
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      const assistantMessage: Message = { role: 'assistant', content: answer };
      setMessages(prev => [...prev, assistantMessage]);

      // Log question and response to analytics (non-blocking)
      logQuestion({
        question: currentInput,
        response: answer,
        used_claude_ai: useClaudeAI
      }).catch(err => console.error('Failed to log analytics:', err));
    } catch (error) {
      console.error('Error getting response:', error);

      // Fallback to pattern matching on error
      const fallbackAnswer = answerQuestion(currentInput);
      const assistantMessage: Message = {
        role: 'assistant',
        content: useClaudeAI
          ? `I'm having trouble connecting to my enhanced AI system right now. Here's what I can tell you:\n\n${fallbackAnswer}\n\n(I'll try using AI again for your next question)`
          : fallbackAnswer
      };
      setMessages(prev => [...prev, assistantMessage]);

      // Don't permanently disable Claude AI - let it retry on next message
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[600px] bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="bg-[#5D3A6E] text-white px-4 py-3 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/Cheerful Woman with Voluminous Curls.png"
            alt="Sophia"
            className="w-10 h-10 rounded-full border-2 border-white"
          />
          <div>
            <h3 className="font-bold">Ask Sophia</h3>
            <p className="text-xs opacity-90">EHR Process Assistant</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-[#5D3A6E] text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[80%] rounded-lg px-4 py-2 bg-gray-100 text-gray-900">
              <div className="flex items-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                <p className="text-sm">Sophia is thinking...</p>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5D3A6E]"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !inputMessage.trim()}
            className="px-4 py-2 bg-[#5D3A6E] text-white rounded-lg hover:bg-[#4A2D57] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
