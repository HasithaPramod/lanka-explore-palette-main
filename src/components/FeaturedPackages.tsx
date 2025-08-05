import React from 'react';
import PackageCard from './PackageCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import beachImage from '@/assets/package-beach.jpg';
import wildlifeImage from '@/assets/package-wildlife.jpg';
import culturalImage from '@/assets/package-cultural.jpg';

const FeaturedPackages = () => {
  const packages = [
    {
      title: "Cultural Heritage Explorer",
      description: "Journey through ancient kingdoms, sacred temples, and UNESCO World Heritage sites that tell the story of Sri Lanka's rich cultural tapestry.",
      image: culturalImage,
      duration: "8 Days",
      groupSize: "2-12 people",
      price: "From $899",
      rating: 4.9,
      highlights: [
        "Ancient city of Polonnaruwa",
        "Sacred Temple of the Tooth",
        "Sigiriya Rock Fortress"
      ],
      variant: 'featured' as const
    },
    {
      title: "Tropical Paradise Escape",
      description: "Unwind on pristine beaches, swim in crystal-clear waters, and experience the laid-back coastal culture of Sri Lanka's stunning coastline.",
      image: beachImage,
      duration: "6 Days",
      groupSize: "2-8 people",
      price: "From $699",
      rating: 4.8,
      highlights: [
        "Mirissa whale watching",
        "Unawatuna beach relaxation",
        "Galle Fort exploration"
      ]
    },
    {
      title: "Wildlife Adventure Safari",
      description: "Encounter magnificent elephants, elusive leopards, and diverse wildlife in Sri Lanka's renowned national parks and conservation areas.",
      image: wildlifeImage,
      duration: "7 Days",
      groupSize: "2-10 people",
      price: "From $799",
      rating: 4.9,
      highlights: [
        "Yala National Park safari",
        "Elephant orphanage visit",
        "Udawalawe game drives"
      ]
    }
  ];

  return (
    <section id="packages" className="py-20 bg-gradient-to-br from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Featured
            <span className="block bg-gradient-tropical bg-clip-text text-transparent">
              Tour Packages
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our most popular tours, carefully crafted to showcase the best of Sri Lanka's 
            natural beauty, cultural heritage, and authentic experiences.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <div key={pkg.title} className="animate-fade-in" style={{ animationDelay: `${index * 200}ms` }}>
              <PackageCard {...pkg} />
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center animate-fade-in">
          <Button variant="tropical" size="lg" className="group">
            View All Packages
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackages;