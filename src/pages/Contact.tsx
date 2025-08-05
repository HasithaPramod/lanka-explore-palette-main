import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Calendar, Users } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    inquiry: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+94 11 234 5678', '+94 77 123 4567'],
      description: 'Call us for immediate assistance'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@ceylontrails.com', 'bookings@ceylontrails.com'],
      description: 'Send us your inquiries anytime'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['123 Galle Road', 'Colombo 03, Sri Lanka'],
      description: 'Visit our office in the heart of Colombo'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 9:00 AM - 2:00 PM'],
      description: 'We\'re here when you need us'
    }
  ];

  const offices = [
    {
      city: 'Colombo',
      address: '123 Galle Road, Colombo 03',
      phone: '+94 11 234 5678',
      email: 'colombo@ceylontrails.com',
      isMain: true
    },
    {
      city: 'Kandy',
      address: '45 Temple Street, Kandy',
      phone: '+94 81 123 4567',
      email: 'kandy@ceylontrails.com',
      isMain: false
    },
    {
      city: 'Galle',
      address: '78 Fort Area, Galle',
      phone: '+94 91 123 4567',
      email: 'galle@ceylontrails.com',
      isMain: false
    }
  ];

  const faqs = [
    {
      question: 'How far in advance should I book?',
      answer: 'We recommend booking at least 2-4 weeks in advance, especially during peak season (December to March).'
    },
    {
      question: 'Do you provide airport transfers?',
      answer: 'Yes, we provide complimentary airport transfers for all our tour packages.'
    },
    {
      question: 'What is included in your tour packages?',
      answer: 'Our packages typically include accommodation, meals, transportation, entrance fees, and guide services. Specific inclusions vary by package.'
    },
    {
      question: 'Can I customize an existing package?',
      answer: 'Absolutely! We specialize in creating customized experiences. Contact us to discuss your preferences.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-tropical text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <MessageCircle className="w-16 h-16 mx-auto mb-6 animate-fade-in" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-200">
              Ready to start planning your Sri Lankan adventure? We're here to help make it happen.
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="p-8 shadow-card animate-fade-in">
                  <h2 className="text-2xl font-bold text-card-foreground mb-6">Send us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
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
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      />
                      <Select value={formData.inquiry} onValueChange={(value) => setFormData(prev => ({ ...prev, inquiry: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Type of Inquiry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="package">Package Inquiry</SelectItem>
                          <SelectItem value="custom">Custom Tour</SelectItem>
                          <SelectItem value="booking">Booking Assistance</SelectItem>
                          <SelectItem value="general">General Information</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Input
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    />
                    <Textarea
                      placeholder="Tell us about your travel plans, questions, or special requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      rows={6}
                    />
                    <Button type="submit" variant="hero" size="lg" className="w-full group">
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </Button>
                  </form>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-6 animate-fade-in animation-delay-200">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <Card key={index} className="p-6 hover-scale">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-card-foreground mb-1">{info.title}</h3>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-sm text-muted-foreground">{detail}</p>
                          ))}
                          <p className="text-xs text-muted-foreground mt-1">{info.description}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}

                {/* Quick Contact */}
                <Card className="p-6 bg-gradient-tropical text-white">
                  <h3 className="text-xl font-semibold mb-4">Need Immediate Assistance?</h3>
                  <div className="space-y-3">
                    <Button variant="hero" size="sm" className="w-full bg-white text-primary hover:bg-white/90">
                      <Phone className="w-4 h-4" />
                      Call Now
                    </Button>
                    <Button variant="hero" size="sm" className="w-full bg-white/10 text-white border border-white/30 hover:bg-white/20">
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Our Offices */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Offices
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Visit us at any of our convenient locations across Sri Lanka
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {offices.map((office, index) => (
                <Card key={index} className={`p-6 hover-scale animate-fade-in ${office.isMain ? 'ring-2 ring-primary' : ''}`} style={{animationDelay: `${index * 100}ms`}}>
                  {office.isMain && (
                    <div className="inline-block bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full mb-4">
                      Main Office
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-card-foreground mb-4">{office.city}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span>{office.email}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-muted-foreground">
                Quick answers to common questions about our services
              </p>
            </div>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="p-6 animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Find Us
              </h2>
              <p className="text-xl text-muted-foreground">
                Located in the heart of Colombo, easily accessible by car or public transport
              </p>
            </div>
            <Card className="overflow-hidden animate-fade-in">
              <div className="aspect-[16/9] bg-gradient-soft flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Interactive Map Coming Soon</p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;