
import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Johnson',
    role: 'Marketing Director',
    content: 'This AI assistant has transformed my workday. It helps me schedule meetings, research information, and stay organized. It\'s like having a personal assistant at my fingertips 24/7.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5
  },
  {
    name: 'Sarah Williams',
    role: 'Entrepreneur',
    content: 'As a busy entrepreneur, I need tools that save me time. This assistant has become indispensable - from managing my calendar to helping me draft emails and find information quickly.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Software Developer',
    content: 'The natural language processing is incredibly advanced. I can ask complex questions and get thoughtful, accurate responses. It\'s become my go-to research tool.',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Student',
    content: 'This assistant helps me organize my study schedule, research topics, and even explain difficult concepts. It\'s like having a tutor available whenever I need help.',
    avatar: 'https://randomuser.me/api/portraits/women/17.jpg',
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our <span className="text-gradient">Users</span> Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover how our AI assistant is helping people simplify their lives and boost productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-border animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <div className="flex items-center mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <p className="mt-4 text-foreground">{testimonial.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
