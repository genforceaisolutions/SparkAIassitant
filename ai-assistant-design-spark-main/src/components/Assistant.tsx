
import React from 'react';
import { MessageSquare, Clock, Check, Sparkles } from 'lucide-react';
import Button from './Button';

const Assistant = () => {
  return (
    <section id="how-it-works" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How Your <span className="text-gradient">AI Assistant</span> Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Experience seamless interaction with cutting-edge artificial intelligence, designed to make your life easier.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-assistant/10 flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-assistant" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Natural Conversations</h3>
                <p className="text-muted-foreground">
                  Simply talk to your assistant as you would to a person. The AI understands context, remembers your preferences, and responds naturally.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-assistant/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-assistant" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Time-Saving Automation</h3>
                <p className="text-muted-foreground">
                  Let your assistant handle repetitive tasks, set up reminders, organize your schedule, and provide information instantly.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-assistant/10 flex items-center justify-center">
                  <Check className="h-5 w-5 text-assistant" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Personalized Experience</h3>
                <p className="text-muted-foreground">
                  The more you use your assistant, the better it understands your needs, preferences, and habits, creating a truly personalized experience.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                <div className="w-10 h-10 rounded-full bg-assistant/10 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-assistant" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Continuous Learning</h3>
                <p className="text-muted-foreground">
                  Your assistant improves over time through advanced machine learning, constantly adapting to provide better responses and assistance.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Button size="lg">
                Try It Now
              </Button>
            </div>
          </div>

          <div className="relative animate-float lg:ml-12">
            <div className="neo-blur rounded-2xl p-8 md:p-12 shadow-xl border border-assistant/10">
              <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                <div className="p-4 border-b flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-assistant flex items-center justify-center text-white">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">AI Assistant</h4>
                    <p className="text-xs text-muted-foreground">Always ready to help</p>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-assistant flex items-center justify-center text-white font-bold">A</div>
                    </div>
                    <div className="bg-secondary rounded-lg p-3 text-sm">
                      <p>Good morning! I've updated your schedule for today. You have 3 meetings and a reminder to call your mother at 5 PM. Would you like to see your full agenda?</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start justify-end gap-4">
                    <div className="bg-assistant/10 rounded-lg p-3 text-sm">
                      <p>Yes, please show me the full schedule. Also, can you check the weather for today?</p>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold">U</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-assistant flex items-center justify-center text-white font-bold">A</div>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-secondary rounded-lg p-3 text-sm">
                        <p>Here's your schedule for today:</p>
                        <ul className="ml-4 mt-2 list-disc">
                          <li>9:30 AM - Team meeting</li>
                          <li>12:00 PM - Lunch with client</li>
                          <li>3:00 PM - Project review</li>
                          <li>5:00 PM - Call Mom</li>
                        </ul>
                      </div>
                      <div className="bg-secondary rounded-lg p-3 text-sm">
                        <p>The weather today will be sunny with a high of 75°F (24°C). Perfect day for that lunch meeting!</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative mt-4">
                    <input
                      type="text"
                      className="w-full rounded-full border border-gray-300 p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-assistant"
                      placeholder="Ask anything..."
                    />
                    <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-assistant hover:text-assistant-dark">
                      <MessageSquare className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 h-48 w-48 rounded-full bg-assistant/5 -z-10 blur-2xl"></div>
            <div className="absolute -bottom-6 -left-6 h-48 w-48 rounded-full bg-assistant-light/5 -z-10 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Assistant;
