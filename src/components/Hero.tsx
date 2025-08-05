import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, MapPin, Star, Users } from 'lucide-react';
import heroImage from '@/assets/hero-sigiriya.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium">Rated #1 Sri Lanka Tours</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Discover the
                <span className="block bg-gradient-tropical bg-clip-text text-transparent">
                  Pearl of the Indian Ocean
                </span>
              </h1>
              <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
                Embark on extraordinary adventures through Sri Lanka's ancient temples, 
                pristine beaches, lush highlands, and vibrant culture with our expertly 
                crafted tours.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 text-white">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-light">1000+</div>
                <div className="text-sm text-white/80">Happy Travelers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-light">50+</div>
                <div className="text-sm text-white/80">Destinations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-light">15+</div>
                <div className="text-sm text-white/80">Years Experience</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" className="group">
                <MapPin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Explore Tours
              </Button>
              <Button variant="outline" size="xl" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-foreground backdrop-blur-sm">
                <Play className="w-5 h-5" />
                Watch Video
              </Button>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="lg:block hidden space-y-6 animate-fade-in animation-delay-200">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-3">What Makes Us Special</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary-light" />
                  </div>
                  <div>
                    <h4 className="font-medium">Local Expert Guides</h4>
                    <p className="text-sm text-white/80">Authentic insights from passionate locals</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="font-medium">Customizable Itineraries</h4>
                    <p className="text-sm text-white/80">Tailored experiences just for you</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-terracotta/20 rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4 text-terracotta-light" />
                  </div>
                  <div>
                    <h4 className="font-medium">Sustainable Tourism</h4>
                    <p className="text-sm text-white/80">Responsible travel that gives back</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;