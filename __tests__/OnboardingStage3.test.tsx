import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import OnboardingStage3 from '@/components/onBoarding/components/OnboardingStage3';

// Mock react-icons
jest.mock('react-icons/io5', () => ({
  IoCloseOutline: () => <div data-testid="close-icon">Close</div>,
}));

describe('OnboardingStage3', () => {
  const defaultProps = {
    domain: '',
    onDomainChange: jest.fn(),
    dnsType: '',
    onDnsTypeChange: jest.fn(),
    dnsName: '',
    onDnsNameChange: jest.fn(),
    dnsPointsTo: '',
    onDnsPointsToChange: jest.fn(),
    dnsProviders: [],
    onDnsProviderChange: jest.fn(),
    onNext: jest.fn(),
    onBack: jest.fn(),
    onCancel: jest.fn(),
    verifying: false,
    progress: 0,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the component correctly', () => {
    render(<OnboardingStage3 {...defaultProps} />);
    
    expect(screen.getByText('3/3')).toBeInTheDocument();
    expect(screen.getByText('Complete your onboarding')).toBeInTheDocument();
    expect(screen.getByText('Resend Configuration')).toBeInTheDocument();
  });

  it('calls onDomainChange when domain input changes', () => {
    render(<OnboardingStage3 {...defaultProps} />);
    
    const domainInput = screen.getByPlaceholderText('Enter your domain');
    fireEvent.change(domainInput, { target: { value: 'example.com' } });
    
    expect(defaultProps.onDomainChange).toHaveBeenCalledWith('example.com');
  });

  it('calls onNext when "I have Added" button is clicked', () => {
    render(<OnboardingStage3 {...defaultProps} />);
    
    const addButton = screen.getByText('I have Added');
    fireEvent.click(addButton);
    
    expect(defaultProps.onNext).toHaveBeenCalled();
  });

  it('calls onBack when "Back" button is clicked', () => {
    render(<OnboardingStage3 {...defaultProps} />);
    
    const backButton = screen.getByText('Back');
    fireEvent.click(backButton);
    
    expect(defaultProps.onBack).toHaveBeenCalled();
  });

  it('calls onCancel when close button is clicked', () => {
    render(<OnboardingStage3 {...defaultProps} />);
    
    const closeButton = screen.getByTestId('close-icon');
    fireEvent.click(closeButton);
    
    expect(defaultProps.onCancel).toHaveBeenCalled();
  });
});
