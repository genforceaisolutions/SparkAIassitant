
import React from 'react';
import Button from './Button';
import { MessageSquare, ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-assistant to-assistant-light opacity-10"></div>
          <div className="neo-blur border border-assistant/20 p-12 md:p-16 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Experience the Future of <span className="text-gradient">Personal Assistance</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of users who are saving time and increasing productivity with our AI assistant. Start your free trial today, no credit card required.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="group">
                  Get Started for Free
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Schedule a Demo
                </Button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Start your 14-day free trial. No credit card required. Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
