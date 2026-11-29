import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Bot, 
  User, 
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { FetchAirQualityResult } from '../services/aqiService';
import { FamilyProfile } from '../types';
import { chatWithHawaSathi } from '../services/geminiService';

interface AIAssistantChatProps {
  aqiData: FetchAirQualityResult;
  familyProfile: FamilyProfile;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  hasApiKey: boolean;
}

interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export const AIAssistantChat: React.FC<AIAssistantChatProps> = ({
  aqiData,
  familyProfile,
  voiceEnabled,
  onToggleVoice,
  hasApiKey
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: `Namaste! I am **Hawa Sathi (हवा साथी)**, your clean-air family companion.
Current outdoor air is **${aqiData.status.category}** (US AQI **${aqiData.currentPollutants.us_aqi}**, PM2.5 **${aqiData.currentPollutants.pm2_5} µg/m³**).

How can I help your family navigate the winter smog today? You can ask me in English or Hindi!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const speakText = (text: string) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      // Strip markdown tags for cleaner speech
      const plainText = text.replace(/[*#_`]/g, '').slice(0, 300);
      const utterance = new SpeechSynthesisUtterance(plainText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  };

  const handleSend = async (messageToSend?: string) => {
    const text = messageToSend || input;
    if (!text.trim() || isSending) return;

    const userMsg: Message = {
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const history = messages.map((m) => ({
        role: m.role,
        parts: m.content
      }));

      const reply = await chatWithHawaSathi(
        text,
        { aqiData, profile: familyProfile },
        history
      );

      const modelMsg: Message = {
        role: 'model',
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, modelMsg]);
      speakText(reply);
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsSending(false);
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. Please type your query.');
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN'; // Supports Indian English & Hindi words

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        handleSend(transcript);
      };
      recognition.onerror = () => setIsListening(false);

      recognition.start();
    } catch (e) {
      console.error('Speech recognition error:', e);
      setIsListening(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Interactive Conversational AI
            </span>
            <span className="text-xs text-slate-400">
              {hasApiKey ? '✨ Gemini 1.5 Active' : '⚡ Built-in Expert Mode'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-2">
            Ask Hawa Sathi (हवा साथी से पूछें)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Empathetic advice on ventilation timing, safe school drop hours, DIY purifiers, and throat/eye soothing home remedies.
          </p>
        </div>

        <button
          onClick={onToggleVoice}
          className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
            voiceEnabled
              ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          {voiceEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
          <span>{voiceEnabled ? 'Voice Guidance On' : 'Voice Muted'}</span>
        </button>
      </div>

      {/* Chat Container */}
      <div className="rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl flex flex-col h-[560px] overflow-hidden">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg, index) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={index}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white ${
                    isUser
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
                      : 'bg-gradient-to-br from-cyan-600 to-blue-700 shadow-md shadow-cyan-500/20'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 shadow-sm text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap space-y-2">{msg.content}</div>
                  <div
                    className={`text-[10px] mt-2 font-mono ${
                      isUser ? 'text-emerald-200 text-right' : 'text-slate-500 text-left'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}
          {isSending && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyan-600 flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-2xl rounded-tl-none text-xs text-slate-400 flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                <span>Hawa Sathi is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-slate-950/60 border-t border-slate-800/80 overflow-x-auto flex items-center gap-2 scrollbar-none text-[11px]">
          <span className="text-slate-500 flex items-center gap-1 shrink-0 font-medium">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            Quick asks:
          </span>
          {[
            'Can my child play outside at 4 PM?',
            'How to build a ₹1500 DIY purifier?',
            'Why is morning fog more toxic than afternoon air?',
            'My throat is scratchy, what natural remedies help?'
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 whitespace-nowrap transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 sm:p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question or ask in Hindi (e.g. आज शाम को बाहर जाना सुरक्षित है?)..."
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
          />

          <button
            onClick={handleVoiceInput}
            title={isListening ? 'Listening...' : 'Voice Input (Speak)'}
            className={`p-2.5 rounded-xl border transition-all ${
              isListening
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 animate-pulse'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isSending}
            className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold transition-all shadow-md disabled:opacity-40 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
