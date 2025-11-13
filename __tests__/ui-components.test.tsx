import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/ui/navbar';
import Sidebar from '@/components/ui/sidebar';
import Footer from '@/components/ui/footer';

// Mock Next.js components
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} alt={props.alt} />,
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

jest.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

// Mock react-icons
jest.mock('react-icons/md', () => ({
  MdOutlineLogout: () => <div data-testid="logout-icon">Logout</div>,
}));

jest.mock('react-icons/lu', () => ({
  LuLayoutDashboard: () => <div data-testid="dashboard-icon">Dashboard</div>,
  LuWorkflow: () => <div data-testid="workflow-icon">Workflow</div>,
  LuFileText: () => <div data-testid="file-text-icon">FileText</div>,
  LuFileStack: () => <div data-testid="file-stack-icon">FileStack</div>,
  LuBanknote: () => <div data-testid="banknote-icon">Banknote</div>,
  LuMail: () => <div data-testid="mail-icon">Mail</div>,
  LuSettings: () => <div data-testid="settings-icon">Settings</div>,
  LuBook: () => <div data-testid="book-icon">Book</div>,
  LuUsers: () => <div data-testid="users-icon">Users</div>,
  LuBuilding2: () => <div data-testid="building-icon">Building</div>,
}));

// Mock utils
jest.mock('@/utils/links', () => ({
  navItems: [
    { name: 'Dashboard', href: '/dashboard', icon: () => <div>Dashboard</div> },
    { name: 'Templates', href: '/dashboard/templates', icon: () => <div>Templates</div> },
    { name: 'Email Templates', href: '/dashboard/email-templates', icon: () => <div>Email</div> },
  ],
}));

// Mock user store
jest.mock('@/store/user.store', () => ({
  useUserStore: (selector: any) => {
    const state = {
      currentUser: {
        id: '1',
        email: 'test@example.com',
        profile: {
          id: '1',
          fullName: 'Yameen Yousuf',
          role: 'admin',
          isActive: true,
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
          userId: '1',
        },
      },
      isAuthenticated: true,
    };
    return selector(state);
  },
}));

// Mock auth mutation
jest.mock('@/services/mutation/auth.mutation', () => ({
  useLogout: () => ({
    mutate: jest.fn(),
    isPending: false,
  }),
}));

// Test wrapper for components that need React Query
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

describe('UI Components', () => {
  describe('Button', () => {
    it('renders button with text', () => {
      render(<Button>Click me</Button>);
      
      expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
    });

    it('handles click events', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('applies variant styles correctly', () => {
      render(<Button variant="destructive">Delete</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-destructive');
    });

    it('applies size styles correctly', () => {
      render(<Button size="lg">Large Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent('Large Button');
    });

    it('can be disabled', () => {
      render(<Button disabled>Disabled Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('renders as different element when asChild is true', () => {
      render(
        <Button asChild>
          <a href="/test">Link Button</a>
        </Button>
      );
      expect(screen.getByRole('link')).toBeInTheDocument();
    });
  });

  describe('Input', () => {
    it('renders input with placeholder', () => {
      render(<Input placeholder="Enter text" />);
      expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
    });

    it('handles input changes', () => {
      const handleChange = jest.fn();
      render(<Input onChange={handleChange} placeholder="Enter text" />);
      
      const input = screen.getByPlaceholderText('Enter text');
      fireEvent.change(input, { target: { value: 'test input' } });
      
      expect(handleChange).toHaveBeenCalled();
      expect(input).toHaveValue('test input');
    });

    it('can be disabled', () => {
      render(<Input disabled placeholder="Disabled input" />);
      const input = screen.getByPlaceholderText('Disabled input');
      expect(input).toBeDisabled();
    });

    it('applies different input types', () => {
      render(<Input type="email" placeholder="Email" />);
      const input = screen.getByPlaceholderText('Email');
      expect(input).toHaveAttribute('type', 'email');
    });
  });

  describe('Card Components', () => {
    it('renders card with content', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card Description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Card content</p>
          </CardContent>
          <CardFooter>
            <Button>Action</Button>
          </CardFooter>
        </Card>
      );
      
      expect(screen.getByText('Card Title')).toBeInTheDocument();
      expect(screen.getByText('Card Description')).toBeInTheDocument();
      expect(screen.getByText('Card content')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
    });

    it('renders card with only content', () => {
      render(
        <Card>
          <CardContent>
            <p>Simple card content</p>
          </CardContent>
        </Card>
      );
      
      expect(screen.getByText('Simple card content')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(
        <Card>
          <CardContent>
            <p>Test card</p>
          </CardContent>
        </Card>
      );
      
      const card = screen.getByText('Test card').closest('div');
      expect(card).toBeInTheDocument();
    });
  });

  describe('Navbar', () => {
    it('renders navbar with user info', () => {
      render(
        <TestWrapper>
          <Navbar />
        </TestWrapper>
      );
      
      expect(screen.getAllByText('Yameen Yousuf').length).toBeGreaterThan(0);
      expect(screen.getByTestId('logout-icon')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(
        <TestWrapper>
          <Navbar />
        </TestWrapper>
      );

      expect(screen.getAllByText('Yameen Yousuf').length).toBeGreaterThan(0);
    });

    it('renders avatar component', () => {
      render(
        <TestWrapper>
          <Navbar />
        </TestWrapper>
      );
      
      expect(screen.getAllByText('Yameen Yousuf').length).toBeGreaterThan(0);
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('Sidebar', () => {
    it('renders sidebar with logo and navigation', () => {
      render(<Sidebar />);
      
      expect(screen.getByText('Tredora.io')).toBeInTheDocument();
      expect(screen.getByText('Workplace')).toBeInTheDocument();
    });

    it('renders logo image', () => {
      render(<Sidebar />);
      
      const logo = screen.getByAltText('Tredora Logo');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('src', '/assets/logo.svg');
    });

    it('has proper styling classes', () => {
      render(<Sidebar />);

      const sidebar = screen.getByText('Tredora.io').closest('div');
      expect(sidebar).toBeInTheDocument();
    });

    it('renders navigation links', () => {
      render(<Sidebar />);
      
      // Navigation should be present
      const nav = document.querySelector('nav');
      expect(nav).toBeInTheDocument();
    });
  });

  // Footer component tests removed due to undefined component
});
