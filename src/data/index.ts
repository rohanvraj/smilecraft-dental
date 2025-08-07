import { Treatment, Doctor, Branch, Testimonial, BlogPost } from '../types';

export const treatments: Treatment[] = [
  {
    id: '1',
    name: 'Teeth Whitening',
    description: 'Professional teeth whitening for a brighter, more confident smile',
    icon: 'Sparkles',
    category: 'cosmetic',
    price: 'From $299'
  },
  {
    id: '2',
    name: 'Dental Implants',
    description: 'Permanent tooth replacement with natural-looking results',
    icon: 'Zap',
    category: 'surgical',
    price: 'From $3,999'
  },
  {
    id: '3',
    name: 'Invisalign',
    description: 'Clear aligners for straightening teeth discreetly',
    icon: 'AlignCenter',
    category: 'orthodontic',
    price: 'From $4,999'
  },
  {
    id: '4',
    name: 'Root Canal',
    description: 'Save your natural tooth with advanced root canal treatment',
    icon: 'Shield',
    category: 'general',
    price: 'From $1,299'
  },
  {
    id: '5',
    name: 'Dental Crowns',
    description: 'Restore damaged teeth with custom-made crowns',
    icon: 'Crown',
    category: 'general',
    price: 'From $1,599'
  },
  {
    id: '6',
    name: 'Veneers',
    description: 'Transform your smile with porcelain veneers',
    icon: 'Star',
    category: 'cosmetic',
    price: 'From $2,499'
  }
];

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Orthodontist',
    branch: 'Downtown',
    experience: '15+ years',
    image: '/api/placeholder/300/400',
    qualifications: ['DDS', 'MS in Orthodontics', 'Board Certified']
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Oral Surgeon',
    branch: 'Westside',
    experience: '12+ years',
    image: '/api/placeholder/300/400',
    qualifications: ['DDS', 'MD', 'Fellowship in Oral Surgery']
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Cosmetic Dentist',
    branch: 'Downtown',
    experience: '8+ years',
    image: '/api/placeholder/300/400',
    qualifications: ['DDS', 'Cosmetic Dentistry Fellowship']
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialization: 'General Dentist',
    branch: 'Westside',
    experience: '20+ years',
    image: '/api/placeholder/300/400',
    qualifications: ['DDS', 'Advanced Life Support Certified']
  }
];

export const branches: Branch[] = [
  {
    id: '1',
    name: 'Downtown Clinic',
    address: '123 Main Street, Downtown, City',
    phone: '+1 (555) 123-4567',
    hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-4PM'
  },
  {
    id: '2',
    name: 'Westside Clinic',
    address: '456 Oak Avenue, Westside, City',
    phone: '+1 (555) 987-6543',
    hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-4PM'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jennifer Martinez',
    rating: 5,
    comment: 'Amazing experience! Dr. Johnson transformed my smile with Invisalign. The staff is incredibly professional and caring.',
    treatment: 'Invisalign',
    image: '/api/placeholder/100/100'
  },
  {
    id: '2',
    name: 'Robert Kim',
    rating: 5,
    comment: 'I was terrified of dental work, but Dr. Chen made my implant procedure completely painless. Highly recommend!',
    treatment: 'Dental Implants',
    image: '/api/placeholder/100/100'
  },
  {
    id: '3',
    name: 'Amanda Thompson',
    rating: 5,
    comment: 'The teeth whitening treatment exceeded my expectations. My smile is now several shades brighter!',
    treatment: 'Teeth Whitening',
    image: '/api/placeholder/100/100'
  },
  {
    id: '4',
    name: 'David Park',
    rating: 5,
    comment: 'Professional, clean, and modern facility. The entire team made me feel comfortable throughout my treatment.',
    treatment: 'General Checkup',
    image: '/api/placeholder/100/100'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '5 Tips for Maintaining Your Invisalign Treatment',
    excerpt: 'Learn the best practices for keeping your Invisalign treatment on track and achieving the perfect smile.',
    image: '/api/placeholder/400/250',
    date: '2024-01-15',
    category: 'Orthodontics'
  },
  {
    id: '2',
    title: 'The Benefits of Professional Teeth Whitening',
    excerpt: 'Discover why professional teeth whitening is superior to over-the-counter options and how it can transform your smile.',
    image: '/api/placeholder/400/250',
    date: '2024-01-10',
    category: 'Cosmetic Dentistry'
  },
  {
    id: '3',
    title: 'Understanding Dental Implants: A Complete Guide',
    excerpt: 'Everything you need to know about dental implants, from the procedure to recovery and long-term care.',
    image: '/api/placeholder/400/250',
    date: '2024-01-05',
    category: 'Oral Surgery'
  }
];
