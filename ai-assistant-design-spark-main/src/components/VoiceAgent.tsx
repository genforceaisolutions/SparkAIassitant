
import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { toast } from "@/hooks/use-toast";

const VOICEFLOW_API_KEY = 'VF.DM.67e4393538b7bf6efd737b60.lVUu2g3K9Ye5tkYB';
const VOICEFLOW_VERSION_ID = 'production';
const VOICEFLOW_PROJECT_ID = '67e4393538b7bf6efd737b60';

type Message = {
  id: string;
  text: string;
  type: 'user' | 'assistant';
};

const VoiceAgent = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Initialize Voiceflow session on component mount
  useEffect(() => {
    const initSession = async () => {
      try {
        const response = await fetch(`https://general-runtime.voiceflow.com/state/user/${Date.now()}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': VOICEFLOW_API_KEY,
            'versionID': VOICEFLOW_VERSION_ID
          },
          body: JSON.stringify({
            projectID: VOICEFLOW_PROJECT_ID
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          setSessionId(data.state.variables.user_id || Date.now().toString());
          
          // Add initial assistant message
          const initialResponse = data.state.turns.find((turn: any) => turn.type === 'speak')?.speak?.message;
          if (initialResponse) {
            addMessage(initialResponse, 'assistant');
            
            if (!isMuted) {
              speakText(initialResponse);
            }
          }
        } else {
          console.error('Failed to initialize Voiceflow session');
          toast({
            title: "Connection Error",
            description: "Could not connect to the assistant. Please try again.",
            variant: "destructive"
          });
        }
      } catch (error) {
        console.error('Error initializing Voiceflow session:', error);
        toast({
          title: "Connection Error",
          description: "Could not connect to the assistant. Please try again.",
          variant: "destructive"
        });
      }
    };
    
    initSession();
  }, []);
  
  // Auto-scroll to the bottom of the chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const addMessage = (text: string, type: 'user' | 'assistant') => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      type
    }]);
  };
  
  const speakText = (text: string) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;
    window.speechSynthesis.speak(speech);
  };
  
  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);
    addMessage(userMessage, 'user');
    
    try {
      const response = await fetch(`https://general-runtime.voiceflow.com/state/user/${sessionId}/interact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': VOICEFLOW_API_KEY,
          'versionID': VOICEFLOW_VERSION_ID
        },
        body: JSON.stringify({
          action: {
            type: 'text',
            payload: userMessage
          },
          config: {
            tts: true
          }
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        const assistantResponse = data.find((item: any) => item.type === 'speak')?.payload?.message;
        
        if (assistantResponse) {
          addMessage(assistantResponse, 'assistant');
          
          if (!isMuted) {
            speakText(assistantResponse);
          }
        }
      } else {
        console.error('Failed to get response from Voiceflow');
        toast({
          title: "Error",
          description: "Failed to get a response. Please try again.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error sending message to Voiceflow:', error);
      toast({
        title: "Error",
        description: "Could not connect to the assistant. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) {
      window.speechSynthesis.cancel();
    }
  };
  
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (e) => {
        audioChunksRef.current.push(e.data);
      };
      
      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const reader = new FileReader();
        
        reader.onload = async (e) => {
          if (e.target && e.target.result) {
            const base64Audio = (e.target.result as string).split(',')[1];
            await processAudioInput(base64Audio);
          }
        };
        
        reader.readAsDataURL(audioBlob);
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      toast({
        title: "Microphone Error",
        description: "Could not access your microphone. Please check permissions.",
        variant: "destructive"
      });
    }
  };
  
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      // Stop all audio tracks
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };
  
  const processAudioInput = async (base64Audio: string) => {
    setIsLoading(true);
    
    try {
      // This is a simplified example. In a real application, you would:
      // 1. Send the audio to a speech-to-text service
      // 2. Process the resulting text
      
      // For now, we'll use a placeholder message
      const transcribedText = "Sorry, voice transcription is not implemented in this demo.";
      addMessage(transcribedText, 'user');
      
      // Send the transcribed text to Voiceflow
      const response = await fetch(`https://general-runtime.voiceflow.com/state/user/${sessionId}/interact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': VOICEFLOW_API_KEY,
          'versionID': VOICEFLOW_VERSION_ID
        },
        body: JSON.stringify({
          action: {
            type: 'text',
            payload: transcribedText
          },
          config: {
            tts: true
          }
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        const assistantResponse = data.find((item: any) => item.type === 'speak')?.payload?.message;
        
        if (assistantResponse) {
          addMessage(assistantResponse, 'assistant');
          
          if (!isMuted) {
            speakText(assistantResponse);
          }
        }
      }
    } catch (error) {
      console.error('Error processing audio:', error);
      toast({
        title: "Processing Error",
        description: "Could not process your voice input. Please try typing instead.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto rounded-xl shadow-lg overflow-hidden border border-border bg-card">
      <div className="bg-secondary/80 p-4 flex items-center justify-between border-b">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-assistant flex items-center justify-center text-white">
            <Volume2 size={20} />
          </div>
          <div className="ml-3">
            <h3 className="font-semibold">AI Assistant</h3>
            <p className="text-xs text-muted-foreground">
              {isLoading ? 'Thinking...' : 'Ready to help'}
            </p>
          </div>
        </div>
        <button
          onClick={toggleMute}
          className="p-2 rounded-full hover:bg-secondary transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/10">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-xl p-3 ${
                message.type === 'user'
                  ? 'bg-assistant/10 text-foreground ml-12'
                  : 'bg-secondary text-foreground mr-12'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.text}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 border-t bg-background">
        <div className="relative flex items-center">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message..."
            className="w-full pl-4 pr-20 py-3 rounded-full border focus:outline-none focus:ring-2 focus:ring-assistant resize-none min-h-[50px] max-h-[100px]"
            disabled={isLoading}
          />
          <div className="absolute right-2 flex items-center space-x-1">
            <button
              className={`p-2 rounded-full ${isRecording ? 'bg-red-500 text-white' : 'hover:bg-secondary/80'} transition-colors`}
              onClick={isRecording ? stopRecording : startRecording}
              type="button"
              disabled={isLoading}
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
            <button
              className="p-2 rounded-full bg-assistant text-white hover:bg-assistant/80 transition-colors"
              onClick={handleSendMessage}
              type="button"
              disabled={isLoading || !input.trim()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 rotate-90"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceAgent;
