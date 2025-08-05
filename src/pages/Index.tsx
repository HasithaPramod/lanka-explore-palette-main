import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import FeaturedPackages from '@/components/FeaturedPackages';
import CustomTourForm from '@/components/CustomTourForm';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <FeaturedPackages />
        <CustomTourForm />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
