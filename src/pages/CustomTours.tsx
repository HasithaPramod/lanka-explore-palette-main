import React from 'react';
import Navigation from '@/components/Navigation';
import CustomTourForm from '@/components/CustomTourForm';

const CustomTours = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <CustomTourForm />
      </main>
    </div>
  );
};

export default CustomTours;