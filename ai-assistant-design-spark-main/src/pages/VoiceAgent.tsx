
import React from 'react';
import Layout from '../components/Layout';
import VoiceAgentComponent from '../components/VoiceAgent';

const VoiceAgentPage = () => {
  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 animate-slide-up">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Talk to Your <span className="text-gradient">AI Assistant</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Experience the power of voice interaction with our AI assistant. Ask questions, get information, or just chat.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto h-[600px]">
            <VoiceAgentComponent />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default VoiceAgentPage;
