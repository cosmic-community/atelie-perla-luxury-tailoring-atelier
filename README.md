# Atelie Perla - Luxury Tailoring Atelier

![App Preview](https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=300&fit=crop&auto=format)

A sophisticated and elegant website for Atelie Perla, a luxury tailoring atelier in Fier, Albania. This premium website showcases the artistry and craftsmanship of custom tailoring with modern design, smooth animations, and interactive features.

## ✨ Features

- **Fullscreen Slideshow**: Elegant showcase of dresses and suits with smooth transitions
- **Interactive Portfolio**: Grid-style gallery with hover effects and detailed views
- **Service Showcase**: Custom icons for tailoring specialties (bridal, evening wear, suits, alterations)
- **Engaging Blog**: Style tips and fashion insights to engage customers
- **Contact Integration**: Interactive map, contact form, and social media links
- **Smooth Animations**: Scroll-triggered animations throughout the site
- **Luxury Design**: Black and white base with burgundy and gold accents
- **Mobile Responsive**: Optimized experience across all devices

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68b7ef8466cccb5104c6fd8b&clone_repository=68b7f28466cccb5104c6fd8e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> Design a stylish and creative website for a tailoring atelier named Atelie Perla in Fier, Albania. Main sections: Home: Fullscreen background with a slideshow of elegant dresses and suits, overlay text: 'Elegance tailored to perfection'. About Us: Warm introduction with photos of the atelier, team at work, and philosophy of unique handmade fashion. Services: Custom clothing, bridal gowns, evening wear, men's suits, and alterations. Use icons or illustrations for each service. Portfolio: Grid-style gallery with hover effects to highlight details of the clothes. Blog/News: Short articles or style tips to engage customers. Contact: Interactive map with location in Fier, contact form, phone, email, and social media links. Design style: Creative and modern, with a black and white base, plus elegant touches of burgundy or deep gold. Smooth animations when scrolling.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Cosmic CMS** - Headless content management
- **React Hook Form** - Form handling and validation
- **Lucide React** - Beautiful icons and illustrations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- Bun package manager
- Cosmic CMS account

### Installation

1. Clone the repository and install dependencies:
```bash
bun install
```

2. Set up environment variables:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

3. Run the development server:
```bash
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📊 Cosmic SDK Examples

### Fetching Portfolio Items
```typescript
const response = await cosmic.objects.find({
  type: 'portfolio-items'
}).props(['title', 'slug', 'metadata']).depth(1);

const portfolioItems = response.objects;
```

### Getting Blog Posts
```typescript
const response = await cosmic.objects.find({
  type: 'blog-posts'
}).props(['title', 'slug', 'metadata', 'created_at']).depth(1);

const blogPosts = response.objects.sort((a, b) => 
  new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
);
```

## 🎨 Cosmic CMS Integration

This application uses the following Cosmic object types:

- **Portfolio Items**: Showcase of completed tailoring work
- **Blog Posts**: Style tips and fashion articles
- **Services**: Tailoring specialties and offerings
- **Team Members**: About section profiles
- **Testimonials**: Customer reviews and feedback

The content is dynamically fetched and displayed with smooth animations and responsive layouts.

## 🚀 Deployment Options

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Add environment variables in the Vercel dashboard
3. Deploy with automatic builds on push

### Netlify
1. Connect your repository to Netlify
2. Set build command: `bun run build`
3. Set publish directory: `out` (for static export)
4. Add environment variables

### Other Platforms
The application can be deployed to any platform that supports Next.js applications.

---

Built with ❤️ using [Cosmic](https://www.cosmicjs.com/docs) headless CMS.
<!-- README_END -->