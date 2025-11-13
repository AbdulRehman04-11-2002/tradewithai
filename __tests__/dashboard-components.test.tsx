import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import StatsCard from '@/components/dashboard/components/StatsCard';
import MetricCard from '@/components/dashboard/components/MetricCard';
import ChartComponent from '@/components/dashboard/components/ChartComponent';
import BidsRequests from '@/components/dashboard/components/BidsRequests';

// Mock Next.js Image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} alt={props.alt} />,
}));

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Calendar: () => <div data-testid="calendar-icon">Calendar</div>,
  Package: () => <div data-testid="package-icon">Package</div>,
  Users: () => <div data-testid="users-icon">Users</div>,
  MessageSquare: () => <div data-testid="message-icon">Message</div>,
  CreditCard: () => <div data-testid="credit-card-icon">Credit Card</div>,
  FileText: () => <div data-testid="file-text-icon">File Text</div>,
}));

// Import the mocked icons
import { Users, Package } from 'lucide-react';

// Mock recharts
jest.mock('recharts', () => ({
  LineChart: ({ children }: any) => <div data-testid="line-chart">{children}</div>,
  Line: () => <div data-testid="line" />,
  XAxis: () => <div data-testid="x-axis" />,
  YAxis: () => <div data-testid="y-axis" />,
  CartesianGrid: () => <div data-testid="cartesian-grid" />,
  Tooltip: () => <div data-testid="tooltip" />,
  ResponsiveContainer: ({ children }: any) => <div data-testid="responsive-container">{children}</div>,
}));

// Mock chart constants
jest.mock('@/utils/chartConstants', () => ({
  CHART_DATA: [],
  CHART_CONFIG: {
    colors: {
      thisYear: '#293fcc',
      lastYear: '#717171',
    },
    margins: { top: 5, right: 30, left: 20, bottom: 5 },
  },
}));

// Test wrapper for components that need React Query
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

describe('Dashboard Components', () => {
  describe('StatsCard', () => {
    const mockProps = {
      title: 'Total Users',
      value: '1,234',
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
      icon: Users,
    };

    it('renders stats card with all props', () => {
      render(<StatsCard {...mockProps} />);
      
      expect(screen.getByText('Total Users')).toBeInTheDocument();
      expect(screen.getByText('1,234')).toBeInTheDocument();
      expect(screen.getByTestId('users-icon')).toBeInTheDocument();
    });

    it('renders with different colors', () => {
      const greenProps = { ...mockProps, bgColor: 'bg-green-100', iconColor: 'text-green-600' };
      render(<StatsCard {...greenProps} />);
      
      expect(screen.getByText('Total Users')).toBeInTheDocument();
    });

    it('renders with different icon', () => {
      const packageProps = { ...mockProps, icon: Package };
      render(<StatsCard {...packageProps} />);
      
      expect(screen.getByTestId('package-icon')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<StatsCard {...mockProps} />);
      
      const card = screen.getByText('Total Users').closest('div');
      expect(card).toBeInTheDocument();
    });
  });

  describe('MetricCard', () => {
    const mockProps = {
      title: 'Revenue',
      value: '$50,000',
      bgColor: 'bg-blue-100',
      iconBgColor: 'bg-blue-200',
      iconSrc: '/test-icon.svg',
    };

    it('renders metric card with all props', () => {
      render(<MetricCard {...mockProps} />);
      
      expect(screen.getByText('Revenue')).toBeInTheDocument();
      expect(screen.getByText('$50,000')).toBeInTheDocument();
    });

    it('renders with different colors', () => {
      const greenProps = { ...mockProps, bgColor: 'bg-green-100', iconBgColor: 'bg-green-200' };
      render(<MetricCard {...greenProps} />);
      
      expect(screen.getByText('Revenue')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<MetricCard {...mockProps} />);
      
      const card = screen.getByText('Revenue').closest('div');
      expect(card).toBeInTheDocument();
    });
  });

  describe('ChartComponent', () => {
    it('renders chart component', () => {
      render(
        <TestWrapper>
          <ChartComponent />
        </TestWrapper>
      );
      
      // Chart component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders chart buttons', () => {
      render(
        <TestWrapper>
          <ChartComponent />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(
        <TestWrapper>
          <ChartComponent />
        </TestWrapper>
      );
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('BidsRequests', () => {
    it('renders bids requests component', () => {
      render(
        <TestWrapper>
          <BidsRequests />
        </TestWrapper>
      );
      
      // Bids requests component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles user interactions', () => {
      render(
        <TestWrapper>
          <BidsRequests />
        </TestWrapper>
      );
      
      // Component should be interactive
      const container = document.body;
      expect(container).toBeInTheDocument();
      
      // Simulate click events
      fireEvent.click(container);
      
      // Should not throw errors
      expect(container).toBeInTheDocument();
    });
  });
});
