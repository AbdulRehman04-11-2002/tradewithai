import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import HeroSection from '@/components/helper/hero-section';
import IntroSection from '@/components/helper/intro-section';
import Navbar from '@/components/helper/landing-navbar';
import Features from '@/components/helper/features';
import ExploreSection from '@/components/helper/explore-section';
import BlogSection from '@/components/helper/blog-section';
import QuestionSection from '@/components/helper/question-section';
import ContactSection from '@/components/helper/contact-section';

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    const { objectFit, ...imgProps } = props;
    return <img {...imgProps} alt={props.alt} style={{ objectFit: objectFit || 'contain' }} />;
  },
}));

// Mock react-icons
jest.mock('react-icons/fa', () => ({
  FaPlay: () => <div data-testid="play-icon">Play</div>,
  FaFileAlt: () => <div data-testid="file-icon">File</div>,
  FaUniversity: () => <div data-testid="university-icon">University</div>,
  FaCopy: () => <div data-testid="copy-icon">Copy</div>,
  FaRecycle: () => <div data-testid="recycle-icon">Recycle</div>,
}));

jest.mock('react-icons/fa6', () => ({
  FaRegCirclePlay: () => <div data-testid="circle-play-icon">Circle Play</div>,
  FaCheck: () => <div data-testid="check-icon">Check</div>,
}));

// Mock data
jest.mock('@/data/mockData', () => ({
  products: [
    {
      id: 1,
      title: 'Test Product',
      category: 'Test Category',
      image: '/test-image.jpg',
      bgColor: 'bg-blue-500',
    },
  ],
  categories: ['All Categories', 'Test Category'],
  faqItems: [
    {
      id: 1,
      question: 'Test Question',
      answer: 'Test Answer',
    },
  ],
}));

describe('Helper/Landing Components', () => {
  describe('HeroSection', () => {
    it('renders hero section with main heading', () => {
      render(<HeroSection />);
      
      expect(screen.getByText('The No-Code Headless CMS That Lets You Build, Manage, and Launch Financial Products')).toBeInTheDocument();
    });

    it('renders call-to-action buttons', () => {
      render(<HeroSection />);
      
      expect(screen.getByText('Sign Up')).toBeInTheDocument();
      expect(screen.getByText('View Demo')).toBeInTheDocument();
    });

    it('renders play icon for demo button', () => {
      render(<HeroSection />);
      
      expect(screen.getByTestId('circle-play-icon')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<HeroSection />);
      
      const container = screen.getByText('The No-Code Headless CMS That Lets You Build, Manage, and Launch Financial Products').closest('section');
      expect(container).toHaveClass('bg-gradient-to-b', 'from-blue-50', 'to-white', 'min-h-screen');
    });

    it('handles button clicks', () => {
      render(<HeroSection />);
      
      const signUpButton = screen.getByText('Sign Up');
      const demoButton = screen.getByText('View Demo');
      
      expect(signUpButton).toBeInTheDocument();
      expect(demoButton).toBeInTheDocument();
      
      fireEvent.click(signUpButton);
      fireEvent.click(demoButton);
      
      // Buttons should be clickable (no errors thrown)
      expect(signUpButton).toBeInTheDocument();
      expect(demoButton).toBeInTheDocument();
    });
  });

  describe('IntroSection', () => {
    it('renders intro section with heading', () => {
      render(<IntroSection />);
      
      expect(screen.getByText('Why Tredora.Io Above All?')).toBeInTheDocument();
    });

    it('renders why us badge', () => {
      render(<IntroSection />);
      
      expect(screen.getByText('Why US')).toBeInTheDocument();
    });

    it('renders partner logos image', () => {
      render(<IntroSection />);
      
      const logoImage = screen.getByAltText('Partner logos');
      expect(logoImage).toBeInTheDocument();
      expect(logoImage).toHaveAttribute('src', '/assets/Logos.svg');
    });

    it('renders play icon', () => {
      render(<IntroSection />);
      
      expect(screen.getByTestId('play-icon')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<IntroSection />);
      
      const container = screen.getByText('Why Tredora.Io Above All?').closest('section');
      expect(container).toHaveClass('bg-white', 'py-10');
    });
  });

  describe('Navbar', () => {
    it('renders navbar component', () => {
      render(<Navbar />);
      
      expect(screen.getByText('Tredora')).toBeInTheDocument();
      expect(screen.getByText('.io')).toBeInTheDocument();
      expect(screen.getByText('About')).toBeInTheDocument();
      expect(screen.getByText('Features')).toBeInTheDocument();
      expect(screen.getByText('Blogs')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
      expect(screen.getByText('Sign In')).toBeInTheDocument();
      expect(screen.getByText('Sign Up')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<Navbar />);
      
      const navbar = screen.getByText('Tredora').closest('nav');
      expect(navbar).toHaveClass('flex', 'items-center', 'justify-between', 'px-12', 'py-4', 'bg-blue-50');
    });
  });

  describe('Features', () => {
    it('renders features component', () => {
      render(<Features />);
      
      expect(screen.getByText('Trade - Features')).toBeInTheDocument();
      expect(screen.getByText('(LC) Automation')).toBeInTheDocument();
      expect(screen.getByText('Bank Bidding & Integration')).toBeInTheDocument();
      expect(screen.getByText('Smart Trade Documentation')).toBeInTheDocument();
      expect(screen.getByText('Compliance & Audit Trails')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<Features />);
      
      const section = screen.getByText('Trade - Features').closest('section');
      expect(section).toHaveClass('bg-gray-50', 'py-20');
    });
  });

  describe('ExploreSection', () => {
    it('renders explore section component', () => {
      render(<ExploreSection />);
      
      expect(screen.getByText("Let's Explore Our New and upcoming products Theme and Templates")).toBeInTheDocument();
      expect(screen.getByText('All Categories')).toBeInTheDocument();
      expect(screen.getByText('Test Category')).toBeInTheDocument();
      expect(screen.getByText('Test Product')).toBeInTheDocument();
      expect(screen.getByText('View All Products')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<ExploreSection />);
      
      const section = screen.getByText("Let's Explore Our New and upcoming products Theme and Templates").closest('section');
      expect(section).toHaveClass('bg-white', 'py-20');
    });
  });

  describe('BlogSection', () => {
    it('renders blog section component', () => {
      render(<BlogSection />);
      
      expect(screen.getByText('Latest Blogs')).toBeInTheDocument();
      expect(screen.getByText('Blog 1: How No-Code Platforms Are Revolutionizing Trade Finance')).toBeInTheDocument();
      expect(screen.getByText('Blog 2: 5 Must-Have Features for a Trade-Ready CMS')).toBeInTheDocument();
      expect(screen.getByText('The Headless Ledger - Exploring automation & scalable CMS solutions.')).toBeInTheDocument();
      expect(screen.getByText('View All Blogs')).toBeInTheDocument();
    });
  });

  describe('QuestionSection', () => {
    it('renders question section component', () => {
      render(<QuestionSection />);
      
      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('ContactSection', () => {
    it('renders contact section component', () => {
      render(<ContactSection />);
      
      // The component should render without errors
      expect(document.body).toBeInTheDocument();
    });
  });
});
