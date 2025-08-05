import React from 'react';
import { Button } from '@/components/ui/button';
import { Clock, Users, MapPin, Star } from 'lucide-react';

interface PackageCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  groupSize: string;
  price: string;
  rating: number;
  highlights: string[];
  variant?: 'default' | 'featured';
}

const PackageCard: React.FC<PackageCardProps> = ({
  title,
  description,
  image,
  duration,
  groupSize,
  price,
  rating,
  highlights,
  variant = 'default'
}) => {
  return (
    <div className={`group relative overflow-hidden rounded-2xl shadow-card hover:shadow-hero transition-all duration-500 hover:-translate-y-2 bg-card ${
      variant === 'featured' ? 'ring-2 ring-primary/20 scale-105' : ''
    }`}>
      {/* Featured Badge */}
      {variant === 'featured' && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-hero text-white px-3 py-1 rounded-full text-sm font-medium">
          Most Popular
        </div>
      )}

      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Rating */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium text-foreground">{rating}</span>
        </div>

        {/* Price */}
        <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full font-semibold">
          {price}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{groupSize}</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="space-y-2 mb-6">
          {highlights.slice(0, 3).map((highlight, index) => (
            <div key={index} className="flex items-start space-x-2 text-sm">
              <MapPin className="w-3 h-3 text-accent mt-1 flex-shrink-0" />
              <span className="text-muted-foreground">{highlight}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Button 
          variant={variant === 'featured' ? 'hero' : 'default'} 
          className="w-full group-hover:scale-105 transition-transform"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default PackageCard;