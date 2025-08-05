import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Send,
  Heart,
  Award,
  Shield,
  Globe
} from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Tour Packages', href: '/#packages' },
    { name: 'Custom Tours', href: '/custom-tours' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
    { name: 'Blog', href: '#' }
  ];

  const destinations = [
    { name: 'Kandy', href: '#' },
    { name: 'Sigiriya', href: '#' },
    { name: 'Ella', href: '#' },
    { name: 'Galle', href: '#' },
    { name: 'Yala National Park', href: '#' },
    { name: 'Nuwara Eliya', href: '#' }
  ];

  const tourTypes = [
    { name: 'Cultural Tours', href: '#' },
    { name: 'Wildlife Safaris', href: '#' },
    { name: 'Beach Holidays', href: '#' },
    { name: 'Adventure Tours', href: '#' },
    { name: 'Wellness Retreats', href: '#' },
    { name: 'Photography Tours', href: '#' }
  ];

  const certifications = [
    { icon: Award, text: 'Licensed Tour Operator' },
    { icon: Shield, text: 'Fully Insured' },
    { icon: Heart, text: 'Sustainable Tourism' },
    { icon: Globe, text: 'International Standards' }
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="bg-gradient-tropical text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Stay Updated with Ceylon<span className="text-accent">Trails</span>
            </h3>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Get the latest travel tips, exclusive offers, and Sri Lankan adventure stories delivered to your inbox
            </p>
          </div>
          <div className="max-w-md mx-auto flex gap-3">
            <Input 
              placeholder="Enter your email" 
              className="bg-white/10 border-white/30 text-white placeholder:text-white/70 focus:ring-white/50" 
            />
            <Button variant="hero" className="bg-white text-primary hover:bg-white/90">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-4">
                  Ceylon<span className="text-accent">Trails</span>
                </h3>
                <p className="text-muted opacity-80 mb-6 leading-relaxed">
                  Your trusted partner for authentic Sri Lankan adventures. We create unforgettable experiences that showcase the true beauty and culture of the Pearl of the Indian Ocean.
                </p>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>123 Galle Road, Colombo 03, Sri Lanka</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>+94 11 234 5678</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>info@ceylontrails.com</span>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex gap-3">
                <Button variant="ghost" size="sm" className="p-2 h-auto hover:bg-accent/20">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 h-auto hover:bg-accent/20">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 h-auto hover:bg-accent/20">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 h-auto hover:bg-accent/20">
                  <Youtube className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="text-muted hover:text-accent transition-colors text-sm leading-relaxed"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="font-bold text-lg mb-6">Top Destinations</h4>
              <ul className="space-y-3">
                {destinations.map((destination, index) => (
                  <li key={index}>
                    <a 
                      href={destination.href} 
                      className="text-muted hover:text-accent transition-colors text-sm leading-relaxed"
                    >
                      {destination.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tour Types */}
            <div>
              <h4 className="font-bold text-lg mb-6">Tour Types</h4>
              <ul className="space-y-3">
                {tourTypes.map((type, index) => (
                  <li key={index}>
                    <a 
                      href={type.href} 
                      className="text-muted hover:text-accent transition-colors text-sm leading-relaxed"
                    >
                      {type.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-12 pt-8 border-t border-muted/20">
            <h4 className="font-bold text-lg mb-6 text-center">Our Certifications & Commitments</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {certifications.map((cert, index) => {
                const IconComponent = cert.icon;
                return (
                  <div key={index} className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-3">
                      <IconComponent className="w-6 h-6 text-accent" />
                    </div>
                    <span className="text-sm text-muted">{cert.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-muted/20 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted">
              © 2024 CeylonTrails. All rights reserved. | Designed with ❤️ for Sri Lanka
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="text-muted hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="text-muted hover:text-accent transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;