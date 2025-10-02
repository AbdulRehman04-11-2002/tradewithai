"use client"

import Navbar from '@/components/helper/landing-navbar';
import HeroSection from '@/components/helper/hero-section';
import IntroSection from '@/components/helper/intro-section';
import Features from '@/components/helper/features';
import ExploreSection from '@/components/helper/explore-section';
import BlogSection from '@/components/helper/blog-section';
import QuestionSection from '@/components/helper/question-section';
import ContactSection from '@/components/helper/contact-section';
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
