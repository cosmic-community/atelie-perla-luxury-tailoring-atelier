import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Blog from '@/components/Blog'
import Contact from '@/components/Contact'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { getPortfolioItems, getBlogPosts, getServices, getTeamMembers, getTestimonials } from '@/lib/cosmic'

export default async function Home() {
  // Fetch all data for the homepage
  const [portfolioItems, blogPosts, services, teamMembers, testimonials] = await Promise.all([
    getPortfolioItems(),
    getBlogPosts(),
    getServices(),
    getTeamMembers(),
    getTestimonials(),
  ])

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About teamMembers={teamMembers} />
      <Services services={services} />
      <Portfolio portfolioItems={portfolioItems.slice(0, 8)} />
      <Blog blogPosts={blogPosts.slice(0, 3)} />
      <Contact testimonials={testimonials.slice(0, 3)} />
      <Footer />
    </main>
  )
}