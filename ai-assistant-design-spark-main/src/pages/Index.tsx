
import React from 'react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Assistant from '../components/Assistant';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Features />
      <Assistant />
      <Testimonials />
      <CTA />
    </Layout>
  );
};

export default Index;
