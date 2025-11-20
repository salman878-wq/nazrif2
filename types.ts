export interface ServiceItem {
  name: string;
  price: string;
}

export interface ServiceCategory {
  title: string;
  icon: React.ReactNode;
  items: ServiceItem[];
}

export interface Course {
  title: string;
  duration: string;
  level: string;
  description: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}