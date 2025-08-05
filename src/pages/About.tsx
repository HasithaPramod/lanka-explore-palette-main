import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Award, Heart, Leaf, Camera } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: "Samantha Perera",
      role: "Founder & Travel Expert",
      experience: "15+ years",
      specialty: "Cultural Heritage Tours",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Rohan Silva",
      role: "Wildlife Specialist",
      experience: "12+ years", 
      specialty: "Safari & Nature Tours",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Priya Fernando",
      role: "Adventure Guide",
      experience: "8+ years",
      specialty: "Hiking & Adventure",
      image: "/api/placeholder/300/300"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Authentic Experiences",
      description: "We believe in showcasing the real Sri Lanka through genuine cultural interactions and local community engagement."
    },
    {
      icon: Leaf,
      title: "Sustainable Tourism",
      description: "Our tours are designed to benefit local communities while preserving Sri Lanka's natural beauty for future generations."
    },
    {
      icon: Users,
      title: "Personal Touch",
      description: "Every tour is crafted with care, ensuring each traveler's unique interests and preferences are met."
    },
    {
      icon: Award,
      title: "Expert Knowledge",
      description: "Our team of local experts brings decades of experience and insider knowledge to every journey."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-tropical text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              About Ceylon<span className="text-accent">Trails</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-200">
              Your gateway to authentic Sri Lankan adventures, crafted with passion and local expertise.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2010, CeylonTrails began as a dream to share the incredible beauty and rich culture of Sri Lanka with the world. What started as a small family business has grown into one of the island's most trusted travel agencies.
                  </p>
                  <p>
                    We specialize in creating personalized experiences that go beyond typical tourist attractions. Our deep local knowledge and partnerships with communities across Sri Lanka allow us to offer authentic adventures that leave lasting memories.
                  </p>
                  <p>
                    From the ancient temples of Kandy to the pristine beaches of the South Coast, from thrilling wildlife safaris to peaceful tea plantation walks, we craft journeys that capture the essence of this magical island.
                  </p>
                </div>
              </div>
              <div className="animate-fade-in animation-delay-200">
                <Card className="p-8 bg-gradient-soft shadow-card">
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                      <div className="text-3xl font-bold text-primary mb-2">2000+</div>
                      <div className="text-sm text-muted-foreground">Happy Travelers</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary mb-2">150+</div>
                      <div className="text-sm text-muted-foreground">Custom Tours</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary mb-2">13+</div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary mb-2">98%</div>
                      <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Values
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide every journey we create
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <Card key={index} className="p-6 text-center hover-scale animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Meet Our Team */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Local experts passionate about sharing Sri Lanka's wonders
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className="overflow-hidden hover-scale animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
                  <div className="aspect-square bg-gradient-soft"></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-card-foreground mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-2">{member.role}</p>
                    <div className="flex gap-2 mb-3">
                      <Badge variant="secondary">{member.experience}</Badge>
                      <Badge variant="outline">{member.specialty}</Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-gradient-tropical text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 animate-fade-in">
              Why Choose CeylonTrails?
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="animate-fade-in">
                <MapPin className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Local Expertise</h3>
                <p>Born and raised in Sri Lanka, we know the hidden gems and authentic experiences.</p>
              </div>
              <div className="animate-fade-in animation-delay-200">
                <Camera className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Personalized Service</h3>
                <p>Every tour is tailored to your interests, ensuring a unique and memorable journey.</p>
              </div>
              <div className="animate-fade-in animation-delay-400">
                <Heart className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Sustainable Tourism</h3>
                <p>We support local communities and preserve Sri Lanka's natural beauty.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;