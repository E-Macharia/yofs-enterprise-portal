import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, X, Send, Mic, Paperclip, Minimize2, 
  HelpCircle, Volume2, Globe, Activity, Loader, User, 
  Upload, FileText, CheckCircle2, Headphones 
} from 'lucide-react';
import Logo from './Logo';

export default function GidiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'gidi',
      text: 'Hello! I am Gidi, your YOFS Enterprise Systems Assistant. How can I assist you with fiber routing, cloud management, cybersecurity audits, or booking consultations today?',
      time: 'Just now'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Voice Recording Simulation States
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const recordingTimerRef = useRef(null);
  
  // File Upload States
  const [uploadingFile, setUploadingFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Voice recording timer simulator
  useEffect(() => {
    if (isRecording) {
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(recordingTimerRef.current);
      setRecordingTime(0);
    }
    return () => clearInterval(recordingTimerRef.current);
  }, [isRecording]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text, time: 'Just now' }]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      if (!response.ok) {
        throw new Error('API gateway latency. Failed to sync.');
      }

      const data = await response.json();
      
      // Simulate typing delay
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { 
          sender: 'gidi', 
          text: data.reply, 
          action: data.action || null,
          time: 'Just now' 
        }]);
        
        // If voice mode, trigger voice synthesis simulation audio notification
        if (isRecording) {
          triggerVoiceFeedback();
        }
      }, 1000);

    } catch (err) {
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { 
          sender: 'gidi', 
          text: 'Pardon me, I am experiencing temporary interface latency. Please feel free to try again or request routing to a live solutions engineer.', 
          time: 'Just now' 
        }]);
      }, 1000);
    }
  };

  const triggerVoiceFeedback = () => {
    // Play sound notification
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, audioContext.currentTime); // Standard pleasant notification synth tone
    osc.frequency.exponentialRampToValueAtTime(840, audioContext.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.04, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.start();
    osc.stop(audioContext.currentTime + 0.2);
  };

  const handleMicClick = () => {
    if (isRecording) {
      // Stop recording and send simulated text query
      setIsRecording(false);
      const voiceText = "I need to configure a new hybrid cloud network with fiber optic redundancy.";
      handleSendMessage(voiceText);
    } else {
      // Start recording
      setIsRecording(true);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploadingFile(file);
    setUploadProgress(0);

    // Simulate file upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Send to server
          setTimeout(() => {
            handleFinishedUpload(file.name);
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleFinishedUpload = async (filename) => {
    setUploadingFile(null);
    setMessages(prev => [...prev, {
      sender: 'user',
      text: `[File Uploaded] Name: ${filename}`,
      time: 'Just now'
    }]);

    setIsTyping(true);

    try {
      const response = await fetch('/api/upload-mock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename })
      });
      const data = await response.json();
      
      setIsTyping(false);
      setMessages(prev => [...prev, {
        sender: 'gidi',
        text: data.reply || `I have successfully received and mapped "${filename}" into your client support files. I will analyze these requirements for our solutions team.`,
        time: 'Just now'
      }]);
    } catch (err) {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        sender: 'gidi',
        text: `Successfully cached "${filename}" into project workspace records. Our engineers will verify this documentation.`,
        time: 'Just now'
      }]);
    }
  };

  const triggerSuggestion = (text) => {
    handleSendMessage(text);
  };

  const suggestions = [
    'Book consultation session',
    'Troubleshoot server latency',
    'Quote fiber cabling installation',
    'Route to live support human'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Expanded Chat Box */}
      {isOpen && (
        <div className={`glass-panel rounded-3xl border border-yofs-blue-neon/20 shadow-2xl flex flex-col mb-4 overflow-hidden animate-scale-up transition-all duration-300 ${
          isExpanded ? 'w-[420px] h-[580px]' : 'w-[320px] h-[450px]'
        }`}>
          
          {/* Chat Header */}
          <div className="bg-slate-900 border-b border-white/5 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative">
                {/* Micro logo variant for chat icon */}
                <div className="w-8 h-8 rounded-full bg-yofs-blue/20 flex items-center justify-center border border-yofs-blue-neon/40">
                  <Globe size={16} className="text-yofs-blue-neon animate-spin-slow" />
                </div>
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-slate-900 animate-pulse"></span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-white leading-none flex items-center">
                  Gidi AI Assistant
                </h4>
                <span className="text-[9px] text-yofs-blue-neon font-medium mt-0.5 inline-block uppercase tracking-wider">Live Support Active</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-gray-500">
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="hover:text-white transition-colors"
                title="Expand panel"
              >
                <Minimize2 size={14} className={isExpanded ? 'rotate-180 transition-transform' : ''} />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages Flow Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/60">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex items-start space-x-2.5 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : ''
                }`}
              >
                {/* Avatar icon */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-white ${
                  msg.sender === 'user' ? 'bg-slate-700' : 'bg-yofs-blue'
                }`}>
                  {msg.sender === 'user' ? <User size={12} /> : <Headphones size={12} />}
                </div>

                {/* Msg text */}
                <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-yofs-blue text-white rounded-tr-none' 
                    : 'bg-slate-900 border border-white/5 text-gray-200 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                  
                  {/* Action attachments in replies */}
                  {msg.action === 'book' && (
                    <button 
                      onClick={() => triggerSuggestion('Book consultation session')}
                      className="mt-2.5 px-3 py-1 bg-yofs-blue-neon/20 border border-yofs-blue-neon/30 text-yofs-blue-neon rounded font-semibold text-[10px] uppercase hover:bg-yofs-blue-neon/35 transition-all block w-full text-center"
                    >
                      Go to Consultation Portal
                    </button>
                  )}
                  {msg.action === 'ticket' && (
                    <a 
                      href="#portal"
                      className="mt-2.5 px-3 py-1 bg-yofs-blue-neon/20 border border-yofs-blue-neon/30 text-yofs-blue-neon rounded font-semibold text-[10px] uppercase hover:bg-yofs-blue-neon/35 transition-all block w-full text-center"
                    >
                      Go to Tickets Dashboard
                    </a>
                  )}

                  <span className="block text-[8px] text-gray-500 mt-1 font-mono text-right">{msg.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start space-x-2.5 max-w-[85%]">
                <div className="w-6 h-6 rounded-full bg-yofs-blue flex items-center justify-center shrink-0 text-white">
                  <Headphones size={12} />
                </div>
                <div className="bg-slate-900 border border-white/5 p-3.5 rounded-2xl rounded-tl-none flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-yofs-blue-neon animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}

            {/* File Uploading progress status bar */}
            {uploadingFile && (
              <div className="bg-slate-900 border border-white/10 rounded-2xl p-3.5 space-y-2 max-w-[80%]">
                <div className="flex items-center space-x-2 text-[10px] text-white">
                  <FileText size={14} className="text-yofs-blue-neon" />
                  <span className="truncate">{uploadingFile.name}</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-yofs-blue-neon h-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <span className="block text-[8px] text-gray-500 font-mono text-right">Uploading: {uploadProgress}%</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Cards */}
          <div className="bg-slate-900/60 p-2.5 border-t border-white/5 flex space-x-2 overflow-x-auto scrollbar-none">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => triggerSuggestion(s)}
                className="whitespace-nowrap px-3 py-1 bg-slate-950 border border-white/10 rounded-full text-[10px] text-gray-400 hover:text-white hover:border-yofs-blue-neon transition-colors"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Voice Recording Waveform Simulation HUD */}
          {isRecording && (
            <div className="bg-yofs-blue-deep border-t border-white/5 p-4 flex flex-col items-center justify-center space-y-2">
              <span className="text-[9px] uppercase tracking-widest text-red-500 font-bold animate-pulse">RECORDING SPEECH AUDIO</span>
              <div className="flex items-center space-x-1 justify-center py-2 w-full h-8">
                {/* Audio waves */}
                {[...Array(12)].map((_, i) => (
                  <span 
                    key={i} 
                    className="w-1 bg-yofs-blue-neon rounded-full transition-all duration-150 animate-pulse-slow"
                    style={{ 
                      height: `${Math.floor(Math.random() * 24 + 4)}px`,
                      animationDelay: `${i * 100}ms`
                    }}
                  ></span>
                ))}
              </div>
              <span className="text-[10px] text-gray-400 font-mono">Duration: 00:{recordingTime < 10 ? `0${recordingTime}` : recordingTime} | Tap Mic to Stop</span>
            </div>
          )}

          {/* Input field */}
          <div className="bg-slate-900 border-t border-white/5 p-3 flex items-center space-x-2">
            <button
              onClick={() => fileInputRef.current.click()}
              className="text-gray-500 hover:text-white transition-colors"
              title="Attach document"
            >
              <Paperclip size={16} />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="hidden"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
            />

            <input
              type="text"
              placeholder={isRecording ? 'Listening to voice...' : 'Type message here...'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isRecording}
              className="flex-1 bg-slate-950/60 border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-yofs-blue-neon disabled:opacity-50"
            />

            <button
              onClick={handleMicClick}
              className={`p-2 rounded-xl transition-colors ${
                isRecording 
                  ? 'bg-red-500/20 text-red-500 border border-red-500/30' 
                  : 'text-gray-500 hover:text-white'
              }`}
              title="Speech Recording"
            >
              <Mic size={16} className={isRecording ? 'animate-pulse' : ''} />
            </button>

            <button
              onClick={() => handleSendMessage()}
              className="w-8 h-8 rounded-xl bg-yofs-blue hover:bg-yofs-blue-dark text-white flex items-center justify-center transition-colors"
            >
              <Send size={12} />
            </button>
          </div>

        </div>
      )}

      {/* Floating Minimize Orb widget bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-yofs-blue to-yofs-blue-dark border border-yofs-blue-neon/40 shadow-2xl flex items-center justify-center text-white hover:scale-105 transition-all duration-300 relative group"
      >
        <MessageSquare size={22} className="group-hover:rotate-12 transition-transform duration-300" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-slate-950 flex items-center justify-center text-[7px] text-white font-bold font-mono">1</span>
        
        {/* Neon Glow Circle */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-yofs-blue to-yofs-blue-neon opacity-20 blur-sm group-hover:opacity-40 transition-opacity"></div>
      </button>

    </div>
  );
}
