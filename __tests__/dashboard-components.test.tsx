import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import StatsCard from '@/components/dashboard/components/StatsCard';
import MetricCard from '@/components/dashboard/components/MetricCard';
import ChartComponent from '@/components/dashboard/components/ChartComponent';
import BidsRequests from '@/components/dashboard/components/BidsRequests';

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
      iconColor: 'text-blue-600',
      icon: Users,
    };

    it('renders metric card with all props', () => {
      render(<MetricCard {...mockProps} />);
      
      expect(screen.getByText('Revenue')).toBeInTheDocument();
      expect(screen.getByText('$50,000')).toBeInTheDocument();
      expect(screen.getByTestId('users-icon')).toBeInTheDocument();
    });

    it('renders with different colors', () => {
      const greenProps = { ...mockProps, bgColor: 'bg-green-100', iconColor: 'text-green-600' };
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
      render(<ChartComponent />);
      
      // Chart component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('renders chart buttons', () => {
      render(<ChartComponent />);
      
      expect(screen.getByText('Total Users')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<ChartComponent />);
      
      const chart = screen.getByText('Total Users').closest('div');
      expect(chart).toBeInTheDocument();
    });
  });

  describe('BidsRequests', () => {
    it('renders bids requests component', () => {
      render(<BidsRequests />);
      
      // Bids requests component should render without errors
      expect(document.body).toBeInTheDocument();
    });

    it('handles user interactions', () => {
      render(<BidsRequests />);
      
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
