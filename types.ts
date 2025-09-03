// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Portfolio item type
export interface PortfolioItem extends CosmicObject {
  type: 'portfolio-items';
  metadata: {
    description: string;
    category: 'bridal' | 'evening-wear' | 'mens-suits' | 'custom-clothing' | 'alterations';
    featured_image: {
      url: string;
      imgix_url: string;
    };
    gallery?: {
      url: string;
      imgix_url: string;
    }[];
    completion_date?: string;
    client_testimonial?: string;
  };
}

// Blog post type
export interface BlogPost extends CosmicObject {
  type: 'blog-posts';
  metadata: {
    content: string;
    excerpt: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    author: Author;
    category: 'style-tips' | 'fashion-trends' | 'atelier-news' | 'client-stories';
    tags: string[];
    published_date: string;
    read_time?: number;
  };
}

// Service type
export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    description: string;
    icon_name: string;
    price_range?: string;
    duration?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    process_steps?: string[];
  };
}

// Team member type
export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    role: string;
    bio: string;
    photo: {
      url: string;
      imgix_url: string;
    };
    experience_years?: number;
    specialties?: string[];
  };
}

// Testimonial type
export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    content: string;
    client_name: string;
    client_photo?: {
      url: string;
      imgix_url: string;
    };
    rating: number;
    service_type: string;
    date: string;
  };
}

// Author type
export interface Author extends CosmicObject {
  type: 'authors';
  metadata: {
    bio?: string;
    avatar?: {
      url: string;
      imgix_url: string;
    };
    social_links?: {
      instagram?: string;
      facebook?: string;
    };
  };
}

// Contact form data
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  service_interest: string;
  message: string;
  preferred_contact: 'email' | 'phone';
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Component prop types
export interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// Type guards
export function isPortfolioItem(obj: CosmicObject): obj is PortfolioItem {
  return obj.type === 'portfolio-items';
}

export function isBlogPost(obj: CosmicObject): obj is BlogPost {
  return obj.type === 'blog-posts';
}

export function isService(obj: CosmicObject): obj is Service {
  return obj.type === 'services';
}

export function isTeamMember(obj: CosmicObject): obj is TeamMember {
  return obj.type === 'team-members';
}

export function isTestimonial(obj: CosmicObject): obj is Testimonial {
  return obj.type === 'testimonials';
}