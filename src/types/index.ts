export interface Treatment {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'general' | 'cosmetic' | 'orthodontic' | 'surgical';
  price?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  branch: string;
  experience: string;
  image: string;
  qualifications: string[];
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  treatment: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export interface ContactForm {
  name: string;
  email: string;
  mobile: string;
  message: string;
  branch: string;
}
