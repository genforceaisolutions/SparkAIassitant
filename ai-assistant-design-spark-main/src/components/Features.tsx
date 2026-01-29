
import React from 'react';
import { Clock, MessageCircle, Calendar, Search, Brain, Lock } from 'lucide-react';

const featuresData = [
  {
    icon: <Brain className="h-12 w-12 text-assistant" />,
    title: 'Smart Conversations',
    description: 'Engage in natural conversations with an AI that understands context and remembers your preferences.'
  },
  {
    icon: <Calendar className="h-12 w-12 text-assistant" />,
    title: 'Schedule Management',
    description: 'Let the assistant manage your calendar, set reminders, and organize your appointments effortlessly.'
  },
  {
    icon: <Search className="h-12 w-12 text-assistant" />,
    title: 'Instant Information',
    description: 'Get quick answers and summaries on virtually any topic without having to search the web yourself.'
  },
  {
    icon: <MessageCircle className="h-12 w-12 text-assistant" />,
    title: 'Multi-platform Support',
    description: 'Use your assistant across all your devices - mobile, desktop, tablet, and more.'
  },
  {
    icon: <Clock className="h-12 w-12 text-assistant" />,
    title: '24/7 Availability',
    description: 'Your AI assistant is always ready to help, no matter the time of day or night.'
  },
  {
    icon: <Lock className="h-12 w-12 text-assistant" />,
    title: 'Privacy Focused',
    description: 'Your data stays private with end-to-end encryption and strict privacy policies.'
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Powerful Features</span> Designed For You
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover how our AI assistant can transform your daily interactions and productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-border hover:border-assistant/20 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 rounded-full w-16 h-16 flex items-center justify-center bg-assistant/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
