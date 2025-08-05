import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, MapPin, Calendar, Users } from 'lucide-react';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryItems = [
    {
      id: 1,
      category: 'cultural',
      title: 'Ancient Temple of the Sacred Tooth',
      location: 'Kandy',
      image: '/api/placeholder/400/300',
      description: 'Exploring the spiritual heart of Sri Lanka'
    },
    {
      id: 2,
      category: 'wildlife',
      title: 'Elephant Safari Adventure',
      location: 'Yala National Park',
      image: '/api/placeholder/400/300',
      description: 'Encountering majestic elephants in their natural habitat'
    },
    {
      id: 3,
      category: 'beach',
      title: 'Pristine Beach Paradise',
      location: 'Mirissa',
      image: '/api/placeholder/400/300',
      description: 'Relaxing on Sri Lanka\'s stunning southern coast'
    },
    {
      id: 4,
      category: 'adventure',
      title: 'Tea Plantation Hiking',
      location: 'Ella',
      image: '/api/placeholder/400/300',
      description: 'Trekking through emerald tea gardens'
    },
    {
      id: 5,
      category: 'cultural',
      title: 'Sigiriya Rock Fortress',
      location: 'Sigiriya',
      image: '/api/placeholder/400/300',
      description: 'Climbing the ancient lion rock'
    },
    {
      id: 6,
      category: 'wildlife',
      title: 'Whale Watching Experience',
      location: 'Mirissa',
      image: '/api/placeholder/400/300',
      description: 'Spotting blue whales in the Indian Ocean'
    },
    {
      id: 7,
      category: 'adventure',
      title: 'White Water Rafting',
      location: 'Kitulgala',
      image: '/api/placeholder/400/300',
      description: 'Thrilling rapids in tropical rainforest'
    },
    {
      id: 8,
      category: 'beach',
      title: 'Sunset at Galle Fort',
      location: 'Galle',
      image: '/api/placeholder/400/300',
      description: 'Historic Dutch fort with ocean views'
    }
  ];

  const categories = [
    { id: 'all', name: 'All', count: galleryItems.length },
    { id: 'cultural', name: 'Cultural', count: galleryItems.filter(item => item.category === 'cultural').length },
    { id: 'wildlife', name: 'Wildlife', count: galleryItems.filter(item => item.category === 'wildlife').length },
    { id: 'beach', name: 'Beach', count: galleryItems.filter(item => item.category === 'beach').length },
    { id: 'adventure', name: 'Adventure', count: galleryItems.filter(item => item.category === 'adventure').length }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const testimonials = [
    {
      text: "These photos capture exactly what made our Sri Lanka trip so magical. The colors, the culture, the natural beauty - everything was perfect!",
      author: "Sarah Johnson",
      tour: "10-Day Cultural Heritage Tour"
    },
    {
      text: "Seeing these images brings back such wonderful memories. Our wildlife safari was beyond our wildest dreams.",
      author: "Michael Chen",
      tour: "7-Day Wildlife Adventure"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-tropical text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Camera className="w-16 h-16 mx-auto mb-6 animate-fade-in" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Gallery
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-200">
              Discover the beauty of Sri Lanka through the eyes of our travelers
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-8">
                {categories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                    {category.name}
                    <Badge variant="secondary" className="ml-1">{category.count}</Badge>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="pb-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item, index) => (
                <Card key={item.id} className="overflow-hidden hover-scale animate-fade-in group cursor-pointer" style={{animationDelay: `${index * 50}ms`}}>
                  <div className="aspect-[4/3] bg-gradient-soft relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <Badge className="mb-2 bg-white/20 text-white border-white/30">
                        {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{item.location}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Experience Sri Lanka in Motion
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Watch our travelers discover the magic of the Pearl of the Indian Ocean
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="overflow-hidden animate-fade-in">
                <div className="aspect-video bg-gradient-soft relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button variant="hero" size="lg" className="gap-2">
                      <Camera className="w-5 h-5" />
                      Play Video
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Wildlife Safari Highlights
                  </h3>
                  <p className="text-muted-foreground">
                    Join us on an unforgettable journey through Yala National Park
                  </p>
                </div>
              </Card>
              <Card className="overflow-hidden animate-fade-in animation-delay-200">
                <div className="aspect-video bg-gradient-soft relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button variant="hero" size="lg" className="gap-2">
                      <Camera className="w-5 h-5" />
                      Play Video
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    Cultural Journey
                  </h3>
                  <p className="text-muted-foreground">
                    Explore ancient temples and vibrant traditions across the island
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Traveler Stories */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                What Our Travelers Say
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Stories from those who've experienced Sri Lanka with us
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-8 animate-fade-in" style={{animationDelay: `${index * 200}ms`}}>
                  <blockquote className="text-lg text-card-foreground mb-6 italic">
                    "{testimonial.text}"
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-soft rounded-full"></div>
                    <div>
                      <div className="font-semibold text-card-foreground">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.tour}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-tropical text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
              Ready to Create Your Own Story?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto animate-fade-in animation-delay-200">
              Let us craft a personalized Sri Lankan adventure that you'll treasure forever
            </p>
            <Button variant="hero" size="lg" className="bg-white text-primary hover:bg-white/90 animate-fade-in animation-delay-400">
              Plan Your Journey
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;