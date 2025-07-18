"use client"

import Navbar from '@/components/ui/landingNavbar';
import HeroSection from '@/components/ui/heroSection';
import IntroSection from '@/components/ui/introSection';
import Features from '@/components/ui/features';
import ExploreSection from '@/components/ui/exploreSection';
import BlogSection from '@/components/ui/blogSection';
import QuestionSection from '@/components/ui/questionSection';
import ContactSection from '@/components/ui/contactSection';
import Footer from '@/components/ui/footer';

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <IntroSection />
      <Features />
      <ExploreSection />
      <BlogSection />
      <QuestionSection />
      <ContactSection />
      <Footer />
    </div>
  );
}