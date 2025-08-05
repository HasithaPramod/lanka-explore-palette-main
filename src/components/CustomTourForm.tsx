import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Users, MapPin, Heart, Camera, Waves, Mountain, Send } from 'lucide-react';

const CustomTourForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    duration: '',
    travelers: '',
    budget: '',
    interests: [],
    startDate: '',
    message: ''
  });

  const interests = [
    { id: 'cultural', label: 'Cultural Heritage', icon: Heart },
    { id: 'wildlife', label: 'Wildlife Safari', icon: Camera },
    { id: 'beach', label: 'Beach & Coast', icon: Waves },
    { id: 'adventure', label: 'Adventure', icon: Mountain },
    { id: 'wellness', label: 'Wellness & Spa', icon: Heart },
    { id: 'photography', label: 'Photography', icon: Camera }
  ];

  const handleInterestToggle = (interestId: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <section id="custom" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Create Your
            <span className="block bg-gradient-tropical bg-clip-text text-transparent">
              Perfect Journey
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Tell us about your dream Sri Lankan adventure, and our expert travel designers 
            will craft a personalized itinerary just for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <Card className="p-8 shadow-card animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                </div>
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>

              {/* Trip Details */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">Trip Details</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <Select value={formData.duration} onValueChange={(value) => setFormData(prev => ({ ...prev, duration: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3-5">3-5 Days</SelectItem>
                      <SelectItem value="6-8">6-8 Days</SelectItem>
                      <SelectItem value="9-12">9-12 Days</SelectItem>
                      <SelectItem value="13+">13+ Days</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={formData.travelers} onValueChange={(value) => setFormData(prev => ({ ...prev, travelers: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Travelers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Solo Traveler</SelectItem>
                      <SelectItem value="2">Couple</SelectItem>
                      <SelectItem value="3-5">Small Group (3-5)</SelectItem>
                      <SelectItem value="6+">Large Group (6+)</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget ($50-100/day)</SelectItem>
                      <SelectItem value="mid">Mid-range ($100-200/day)</SelectItem>
                      <SelectItem value="luxury">Luxury ($200+/day)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Input
                  type="date"
                  placeholder="Preferred Start Date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>

              {/* Interests */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">What interests you?</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {interests.map((interest) => {
                    const IconComponent = interest.icon;
                    const isSelected = formData.interests.includes(interest.id);
                    return (
                      <button
                        key={interest.id}
                        type="button"
                        onClick={() => handleInterestToggle(interest.id)}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center space-y-2 ${
                          isSelected
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border hover:border-primary/50 text-muted-foreground hover:text-primary'
                        }`}
                      >
                        <IconComponent className="w-6 h-6" />
                        <span className="text-sm font-medium">{interest.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Additional Message */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">Tell us more</h3>
                <Textarea
                  placeholder="Any specific requests, must-see places, or special requirements? Let us know!"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" variant="hero" size="lg" className="w-full group">
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                Get My Custom Itinerary
              </Button>
            </form>
          </Card>

          {/* Process Steps */}
          <div className="space-y-8 animate-fade-in animation-delay-200">
            <Card className="p-6 shadow-soft">
              <h3 className="text-xl font-semibold text-card-foreground mb-6">How It Works</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">1</div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">Tell Us Your Dreams</h4>
                    <p className="text-muted-foreground text-sm">Share your preferences, interests, and travel style with us.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold">2</div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">Expert Design</h4>
                    <p className="text-muted-foreground text-sm">Our local experts craft a personalized itinerary just for you.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-terracotta rounded-full flex items-center justify-center text-white font-bold">3</div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">Your Perfect Trip</h4>
                    <p className="text-muted-foreground text-sm">Receive your custom itinerary and start your amazing journey!</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-tropical text-white shadow-soft">
              <h3 className="text-xl font-semibold mb-4">Why Choose Custom Tours?</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Personalized to your interests and pace</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Expert local guides and insider access</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Flexible scheduling and modifications</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Heart className="w-4 h-4" />
                  <span>Authentic cultural experiences</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomTourForm;