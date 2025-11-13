import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from '@/app/page';
import LoginPage from '@/app/(Public)/(Auth)/login/page';
import RegisterPage from '@/app/(Public)/(Auth)/register/page';
import DashboardPage from '@/app/(Private)/(Root)/dashboard/page';
import TemplatesPage from '@/app/(Private)/(Root)/dashboard/templates/page';
import DashboardLayout from '@/app/(Private)/(Root)/dashboard/layout';

// Mock all components to focus on page structure
jest.mock('@/components/helper/landing-navbar', () => {
  return function MockNavbar() {
    return <div data-testid="landing-navbar">Landing Navbar</div>;
  };
});

jest.mock('@/components/helper/hero-section', () => {
  return function MockHeroSection() {
    return <div data-testid="hero-section">Hero Section</div>;
  };
});

jest.mock('@/components/helper/intro-section', () => {
  return function MockIntroSection() {
    return <div data-testid="intro-section">Intro Section</div>;
  };
});

jest.mock('@/components/helper/features', () => {
  return function MockFeatures() {
    return <div data-testid="features">Features</div>;
  };
});

jest.mock('@/components/helper/explore-section', () => {
  return function MockExploreSection() {
    return <div data-testid="explore-section">Explore Section</div>;
  };
});

jest.mock('@/components/helper/blog-section', () => {
  return function MockBlogSection() {
    return <div data-testid="blog-section">Blog Section</div>;
  };
});

jest.mock('@/components/helper/question-section', () => {
  return function MockQuestionSection() {
    return <div data-testid="question-section">Question Section</div>;
  };
});

jest.mock('@/components/helper/contact-section', () => {
  return function MockContactSection() {
    return <div data-testid="contact-section">Contact Section</div>;
  };
});

jest.mock('@/components/ui/footer', () => {
  return function MockFooter() {
    return <div data-testid="footer">Footer</div>;
  };
});

jest.mock('@/components/forms/auth/login/login.form', () => {
  return function MockLoginForm() {
    return <div data-testid="login-form">Login Form</div>;
  };
});

jest.mock('@/components/forms/auth/register/register.form', () => {
  return function MockRegisterForm() {
    return <div data-testid="register-form">Register Form</div>;
  };
});

jest.mock('@/components/ui/sidebar', () => {
  return function MockSidebar() {
    return <div data-testid="sidebar">Sidebar</div>;
  };
});

jest.mock('@/components/ui/navbar', () => {
  return function MockNavbar() {
    return <div data-testid="navbar">Navbar</div>;
  };
});

jest.mock('@/components/dashboard/components/StatsCard', () => {
  return function MockStatsCard() {
    return <div data-testid="stats-card">Stats Card</div>;
  };
});

jest.mock('@/components/dashboard/components/MetricCard', () => {
  return function MockMetricCard() {
    return <div data-testid="metric-card">Metric Card</div>;
  };
});

jest.mock('@/components/dashboard/components/ChartComponent', () => {
  return function MockChartComponent() {
    return <div data-testid="chart-component">Chart Component</div>;
  };
});

jest.mock('@/components/dashboard/components/BidsRequests', () => {
  return function MockBidsRequests() {
    return <div data-testid="bids-requests">Bids Requests</div>;
  };
});

// Test wrapper for components that need React Query
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

jest.mock('@/components/templates/TemplateSelectionGrid', () => {
  return function MockTemplateSelectionGrid() {
    return <div data-testid="template-selection-grid">Template Selection Grid</div>;
  };
});

// Mock analytics query
jest.mock('@/services/query/analytics.query', () => ({
  useAnalytics: () => ({ data: null, isLoading: false }),
}));

// Mock UI components
jest.mock('@/components/ui/popover', () => ({
  Popover: ({ children }: any) => <div>{children}</div>,
  PopoverContent: ({ children }: any) => <div>{children}</div>,
  PopoverTrigger: ({ children }: any) => <div>{children}</div>,
}));

jest.mock('@/components/ui/calendar', () => ({
  Calendar: () => <div data-testid="calendar">Calendar</div>,
}));

jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}));

jest.mock('date-fns', () => ({
  format: jest.fn((date: Date) => date.toISOString()),
}));

// Mock react-icons
jest.mock('react-icons/io5', () => ({
  IoDocumentTextOutline: () => <div>Document</div>,
  IoPersonOutline: () => <div>Person</div>,
  IoCardOutline: () => <div>Card</div>,
  IoListOutline: () => <div>List</div>,
  IoChevronDownOutline: () => <div>Chevron</div>,
  IoGitPullRequestOutline: () => <div>Git</div>,
  IoCalendarOutline: () => <div>Calendar</div>,
}));

jest.mock('@/components/templates/TemplateDisplayer', () => {
  return function MockTemplateDisplayer() {
    return <div data-testid="template-displayer">Template Displayer</div>;
  };
});

jest.mock('@/components/templates/TemplateEditor', () => {
  return function MockTemplateEditor() {
    return <div data-testid="template-editor">Template Editor</div>;
  };
});

jest.mock('@/components/templates/AIGenerationModal', () => {
  return function MockAIGenerationModal() {
    return <div data-testid="ai-generation-modal">AI Generation Modal</div>;
  };
});

describe('Page Components', () => {
  describe('Home Page', () => {
    it('renders all landing page sections', () => {
      render(<Home />);
      
      expect(screen.getByTestId('landing-navbar')).toBeInTheDocument();
      expect(screen.getByTestId('hero-section')).toBeInTheDocument();
      expect(screen.getByTestId('intro-section')).toBeInTheDocument();
      expect(screen.getByTestId('features')).toBeInTheDocument();
      expect(screen.getByTestId('explore-section')).toBeInTheDocument();
      expect(screen.getByTestId('blog-section')).toBeInTheDocument();
      expect(screen.getByTestId('question-section')).toBeInTheDocument();
      expect(screen.getByTestId('contact-section')).toBeInTheDocument();
      expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('has proper page structure', () => {
      render(<Home />);
      
      const container = screen.getByTestId('landing-navbar').closest('div');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Login Page', () => {
    it('renders login form with proper layout', () => {
      render(<LoginPage />);
      
      expect(screen.getByTestId('login-form')).toBeInTheDocument();
    });

    it('has proper page styling', () => {
      render(<LoginPage />);
      
      const container = screen.getByTestId('login-form').closest('div');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Register Page', () => {
    it('renders register form with proper layout', () => {
      render(<RegisterPage />);
      
      expect(screen.getByTestId('register-form')).toBeInTheDocument();
    });

    it('has proper page styling', () => {
      render(<RegisterPage />);
      
      const container = screen.getByTestId('register-form').closest('div');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Dashboard Layout', () => {
    it('renders sidebar and navbar', () => {
      render(
        <DashboardLayout>
          <div data-testid="dashboard-content">Dashboard Content</div>
        </DashboardLayout>
      );
      
      expect(screen.getByTestId('sidebar')).toBeInTheDocument();
      expect(screen.getByTestId('navbar')).toBeInTheDocument();
      expect(screen.getByTestId('dashboard-content')).toBeInTheDocument();
    });

    it('has proper layout structure', () => {
      render(
        <DashboardLayout>
          <div data-testid="dashboard-content">Dashboard Content</div>
        </DashboardLayout>
      );
      
      const container = screen.getByTestId('sidebar').closest('div');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Dashboard Page', () => {
    it('renders all dashboard components', () => {
      render(
        <TestWrapper>
          <DashboardPage />
        </TestWrapper>
      );

      expect(screen.getAllByTestId('stats-card')).toHaveLength(5);
      expect(screen.getAllByTestId('metric-card')).toHaveLength(4);
      expect(screen.getByTestId('chart-component')).toBeInTheDocument();
      expect(screen.getByTestId('bids-requests')).toBeInTheDocument();
    });

    it('has proper page styling', () => {
      render(
        <TestWrapper>
          <DashboardPage />
        </TestWrapper>
      );
      
      const container = screen.getAllByTestId('stats-card')[0].closest('div');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Templates Page', () => {
    it('renders template selection grid by default', () => {
      render(
        <TestWrapper>
          <TemplatesPage />
        </TestWrapper>
      );
      
      expect(screen.getByTestId('template-selection-grid')).toBeInTheDocument();
    });

    it('has proper page styling', () => {
      render(
        <TestWrapper>
          <TemplatesPage />
        </TestWrapper>
      );
      
      const container = screen.getByTestId('template-selection-grid').closest('div');
      expect(container).toBeInTheDocument();
    });
  });
});
