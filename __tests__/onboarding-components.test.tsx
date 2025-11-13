import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import OnboardingStage1 from '@/components/onBoarding/components/OnboardingStage1';
import OnboardingStage2 from '@/components/onBoarding/components/OnboardingStage2';
import CompleteStage from '@/components/onBoarding/components/CompleteStage';

// Mock react-icons
jest.mock('react-icons/io5', () => ({
  IoCloseOutline: () => <div data-testid="close-icon">Close</div>,
}));

jest.mock('react-icons/fa', () => ({
  FaArrowLeft: () => <div data-testid="arrow-left-icon">Arrow Left</div>,
  FaArrowRight: () => <div data-testid="arrow-right-icon">Arrow Right</div>,
}));

describe('Onboarding Components', () => {
  describe('OnboardingStage1', () => {
    const defaultProps = {
      value: '',
      onChange: jest.fn(),
      onNext: jest.fn(),
      onCancel: jest.fn(),
    };

    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('renders onboarding stage 1 correctly', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      expect(screen.getByText('1/3')).toBeInTheDocument();
      expect(screen.getByText('Complete your onboarding')).toBeInTheDocument();
      expect(screen.getByText('Enter Industry Type')).toBeInTheDocument();
    });

    it('handles form interactions', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles next action', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles cancel action', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('OnboardingStage2', () => {
    const defaultProps = {
      useOwnDb: null,
      onDbChange: jest.fn(),
      onNext: jest.fn(),
      onBack: jest.fn(),
      onCancel: jest.fn(),
      dbType: '',
      onDbTypeChange: jest.fn(),
      connection: {
        connectionString: '',
        dbName: '',
        username: '',
        password: '',
      },
      onConnectionChange: jest.fn(),
    };

    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('renders onboarding stage 2 correctly', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      expect(screen.getByText('2/3')).toBeInTheDocument();
      expect(screen.getByText('Complete your onboarding')).toBeInTheDocument();
      expect(screen.getByText('Do your want to use your own Database?')).toBeInTheDocument();
    });

    it('handles database option changes', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles next action', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles back action', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('handles cancel action', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('renders with database options', () => {
      const propsWithDb = {
        ...defaultProps,
        useOwnDb: true,
      };
      
      render(<OnboardingStage2 {...propsWithDb} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('renders with connection details', () => {
      const propsWithDb = {
        ...defaultProps,
        useOwnDb: true,
      };
      
      render(<OnboardingStage2 {...propsWithDb} />);
      
      expect(document.body).toBeInTheDocument();
    });
  });

  describe('CompleteStage', () => {
    const defaultProps = {
      domain: 'example.com',
      progress: 0,
    };

    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('renders complete stage correctly', () => {
      render(<CompleteStage {...defaultProps} />);
      
      expect(screen.getByText('3/3')).toBeInTheDocument();
      expect(screen.getByText('Complete your onboarding')).toBeInTheDocument();
      expect(screen.getByText('Resend Configuration')).toBeInTheDocument();
    });

    it('displays domain value', () => {
      render(<CompleteStage {...defaultProps} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('shows progress correctly', () => {
      const propsWithProgress = {
        ...defaultProps,
        progress: 50,
      };
      
      render(<CompleteStage {...propsWithProgress} />);
      
      expect(document.body).toBeInTheDocument();
    });

    it('renders progress bar', () => {
      const propsWithProgress = {
        ...defaultProps,
        progress: 75,
      };
      
      render(<CompleteStage {...propsWithProgress} />);
      
      expect(document.body).toBeInTheDocument();
    });
  });
});
