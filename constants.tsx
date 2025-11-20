import React from 'react';
import { Scissors, Sparkles, Droplet, Zap } from 'lucide-react';
import { ServiceCategory, Course, Testimonial } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Academy', href: '#academy' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "Hair & Grooming",
    icon: <Scissors className="w-6 h-6" />,
    items: [
      { name: "Male Hair Cut", price: "₹99" },
      { name: "Female Hair Cut", price: "₹199" },
      { name: "Hair Cut, Beard, Color", price: "₹449" },
      { name: "Hair Cut, Beard, D-Tan", price: "₹449" },
      { name: "Hair Cut, Beard, Cleanup", price: "₹449" },
      { name: "Hair Cut, Beard/Shaving & Head", price: "₹449" },
      { name: "Full Global Colour", price: "₹999" },
      { name: "Full Highlight & Keratin", price: "₹1499" },
    ]
  },
  {
    title: "Skin & Spa",
    icon: <Droplet className="w-6 h-6" />,
    items: [
      { name: "Massage", price: "₹249" },
      { name: "Cleanup, D-Tan", price: "₹499" },
      { name: "Facial, D-Tan, Full Hand Wax", price: "₹499" },
      { name: "Body Polishing", price: "₹1799" },
    ]
  },
  {
    title: "Hair Treatments",
    icon: <Sparkles className="w-6 h-6" />,
    items: [
      { name: "Smoothing Treatment", price: "₹899" },
      { name: "Keratin Treatment", price: "₹999" },
      { name: "Botox Treatment", price: "₹1099" },
      { name: "Smoothing Treatment (Female)", price: "₹1999" },
      { name: "Botox Treatment (Advanced)", price: "₹1999" },
      { name: "Kera Smooth Treatment", price: "₹2499" },
      { name: "Nanoplastia Treatment", price: "₹3999" },
    ]
  },
  {
    title: "Waxing & Beauty",
    icon: <Zap className="w-6 h-6" />,
    items: [
      { name: "Half Legs, Under arms, Eyebrow", price: "₹1099" },
      { name: "Full Hand Wax, Full Legs Wax", price: "₹1099" },
      { name: "Under Arms Wax", price: "₹499" },
      { name: "Hair Spa", price: "₹599" },
    ]
  }
];

export const COURSES: Course[] = [
  {
    title: "Professional Makeup",
    duration: "3 Months",
    level: "Advanced",
    description: "Master the art of bridal, editorial, and everyday makeup with hands-on practice.",
    image: "https://i.pinimg.com/736x/1a/32/b2/1a32b2a4ef0f01b3ce7f0cbf91f3d1bc.jpg"
  },
  {
    title: "Hair Styling Certification",
    duration: "4 Months",
    level: "Professional",
    description: "From basic cuts to advanced chemical treatments and creative styling.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop"
  },
  {
    title: "Beauty Therapy Program",
    duration: "6 Months",
    level: "Master",
    description: "Complete skincare, spa therapies, and salon management training.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Short-Term Workshops",
    duration: "1 Week",
    level: "Basic",
    description: "Quick upgrades in specific skills like Nail Art, Saree Draping, or Self-Makeup.",
    image: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?q=80&w=2070&auto=format&fit=crop"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "Regular Client",
    content: "Nazrif Salon transformed my look entirely! The keratin treatment was magical. The ambiance is so luxurious and pink!",
    rating: 5
  },
  {
    name: "Rahul Verma",
    role: "Student",
    content: "I completed my hair styling course here. The faculty is amazing and they provide real practical exposure.",
    rating: 5
  },
  {
    name: "Anjali Desai",
    role: "Bridal Client",
    content: "Booked them for my wedding makeup. I felt like a princess. Highly recommended for their professionalism.",
    rating: 5
  }
];