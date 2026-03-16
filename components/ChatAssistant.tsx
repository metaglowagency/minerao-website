
import React, { useState } from 'react';
import { getProjectAdvice } from '../services/geminiService';
// Added Language import
import { Language } from '../types';

// Updated React.FC with lang prop
const ChatAssistant: React.FC<{ lang: Language }> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isFr = lang === 'fr';
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { 
      role: 'bot', 
      text: isFr 
        ? 'Bienvenue chez MINERAO. Comment puis-je vous aider pour votre projet architectural aujourd\'hui ?' 
        : 'Welcome to MINERAO. How can I assist with your architectural project today?' 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const botResponse = await getProjectAdvice(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Trigger */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-stone-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
        )}
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 bg-white shadow-2xl border border-stone-100 flex flex-col max-h-[500px] animate-fadeIn">
          <div className="p-6 border-b border-stone-50 bg-stone-50">
            <h4 className="text-[10px] tracking-widest uppercase font-bold text-stone-900">
              {isFr ? 'Assistant Projet' : 'Project Assistant'}
            </h4>
            <p className="text-[9px] text-stone-400 uppercase mt-1">
              {isFr ? 'Support Technique Guidé par IA' : 'AI Guided Technical Support'}
            </p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-[300px]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 text-xs leading-relaxed ${m.role === 'user' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-[10px] text-stone-400 italic">{isFr ? 'Réflexion...' : 'Thinking...'}</div>}
          </div>

          <div className="p-4 border-t border-stone-100 flex gap-2">
            <input 
              type="text" 
              placeholder={isFr ? "Posez une question sur les systèmes..." : "Ask about pool systems..."}
              className="flex-1 bg-stone-50 border-none px-4 py-2 text-xs outline-none focus:ring-1 focus:ring-stone-200"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="px-4 py-2 bg-stone-900 text-white text-xs uppercase tracking-widest"
            >
              {isFr ? 'Envoyer' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatAssistant;
