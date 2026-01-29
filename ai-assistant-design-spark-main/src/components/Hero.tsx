
import React from 'react';
import Button from './Button';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2 space-y-6 animate-fade-in">
            <div className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-assistant mb-4">
              <span className="flex h-2 w-2 rounded-full bg-assistant/80 mr-2 animate-ping-slow"></span>
              Now Available
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Your Personal <span className="text-gradient">AI Assistant</span> For Everyday Tasks
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Experience the future of personal assistance. Our AI companion helps you manage your schedule, answer questions, and make your daily life easier.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/voice-agent">
                <Button size="lg" className="group">
                  Try Voice Assistant
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                <MessageSquare className="mr-2 h-4 w-4" />
                Learn More
              </Button>
            </div>
            <div className="pt-6 text-muted-foreground">
              <p>🔒 No credit card required • Cancel anytime</p>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative animate-float">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-assistant/30 to-assistant-light/30 mix-blend-overlay"></div>
              <div className="glass-morphism rounded-xl p-6 m-1">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="p-3 bg-secondary border-b flex items-center">
                    <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="text-xs text-center text-muted-foreground flex-1">AI Assistant</div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-assistant flex items-center justify-center text-white font-bold">A</div>
                      </div>
                      <div className="ml-3 bg-secondary rounded-lg p-3 text-sm max-w-xs">
                        <p>Hello! I'm your AI Assistant. How can I help you today?</p>
                      </div>
                    </div>
                    <div className="flex items-start mb-4 justify-end">
                      <div className="mr-3 bg-assistant/10 rounded-lg p-3 text-sm max-w-xs">
                        <p>Can you help me schedule a meeting for tomorrow?</p>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold">U</div>
                      </div>
                    </div>
                    <div className="flex items-start mb-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-assistant flex items-center justify-center text-white font-bold">A</div>
                      </div>
                      <div className="ml-3 bg-secondary rounded-lg p-3 text-sm max-w-xs">
                        <p>I'd be happy to help! What time would work best for your meeting?</p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full rounded-full border border-gray-300 p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-assistant"
                        placeholder="Type your message..."
                      />
                      <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-assistant hover:text-assistant-dark">
                        <MessageSquare className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 h-64 w-64 rounded-full bg-assistant/10 -z-10 blur-3xl"></div>
            <div className="absolute -top-4 -left-4 h-64 w-64 rounded-full bg-assistant-light/10 -z-10 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
