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

    it('calls onChange when industry input changes', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      const industryInput = screen.getByPlaceholderText('Industry type');
      fireEvent.change(industryInput, { target: { value: 'Technology' } });
      
      expect(defaultProps.onChange).toHaveBeenCalledWith('Technology');
    });

    it('calls onNext when next button is clicked', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      const nextButton = screen.getByText('Next');
      fireEvent.click(nextButton);
      
      expect(defaultProps.onNext).toHaveBeenCalled();
    });

    it('calls onCancel when close button is clicked', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      const closeButton = screen.getByTestId('close-icon');
      fireEvent.click(closeButton);
      
      expect(defaultProps.onCancel).toHaveBeenCalled();
    });

    it('calls onCancel when cancel button is clicked', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      const cancelButton = screen.getByText('Cancel');
      fireEvent.click(cancelButton);
      
      expect(defaultProps.onCancel).toHaveBeenCalled();
    });

    it('displays current form value', () => {
      const propsWithValue = {
        ...defaultProps,
        value: 'Technology',
      };
      
      render(<OnboardingStage1 {...propsWithValue} />);
      
      expect(screen.getByDisplayValue('Technology')).toBeInTheDocument();
    });

    it('has proper styling classes', () => {
      render(<OnboardingStage1 {...defaultProps} />);
      
      const container = screen.getByText('Complete your onboarding').closest('div');
      expect(container).toHaveClass('bg-white', 'rounded-xl', 'shadow-lg');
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

    it('calls onDbChange when database option changes', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      const yesRadio = screen.getByLabelText('Yes');
      fireEvent.click(yesRadio);
      
      expect(defaultProps.onDbChange).toHaveBeenCalledWith(true);
    });

    it('calls onNext when next button is clicked', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      const nextButton = screen.getByText('Next');
      fireEvent.click(nextButton);
      
      expect(defaultProps.onNext).toHaveBeenCalled();
    });

    it('calls onBack when back button is clicked', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      const backButton = screen.getByText('Back');
      fireEvent.click(backButton);
      
      expect(defaultProps.onBack).toHaveBeenCalled();
    });

    it('calls onCancel when close button is clicked', () => {
      render(<OnboardingStage2 {...defaultProps} />);
      
      const closeButton = screen.getByTestId('close-icon');
      fireEvent.click(closeButton);
      
      expect(defaultProps.onCancel).toHaveBeenCalled();
    });

    it('shows database type options when useOwnDb is true', () => {
      const propsWithDb = {
        ...defaultProps,
        useOwnDb: true,
      };
      
      render(<OnboardingStage2 {...propsWithDb} />);
      
      expect(screen.getByText('Select your Database Type')).toBeInTheDocument();
      expect(screen.getByText('MongoDb')).toBeInTheDocument();
      expect(screen.getByText('Postgress')).toBeInTheDocument();
    });

    it('shows connection details when useOwnDb is true', () => {
      const propsWithDb = {
        ...defaultProps,
        useOwnDb: true,
      };
      
      render(<OnboardingStage2 {...propsWithDb} />);
      
      expect(screen.getByText('Enter Connection details')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Connection String')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Database Name')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    });

    it('calls onDbTypeChange when database type changes', () => {
      const propsWithDb = {
        ...defaultProps,
        useOwnDb: true,
      };
      
      render(<OnboardingStage2 {...propsWithDb} />);
      
      const mongoRadio = screen.getByLabelText('MongoDb');
      fireEvent.click(mongoRadio);
      
      expect(defaultProps.onDbTypeChange).toHaveBeenCalledWith('MongoDb');
    });

    it('calls onConnectionChange when connection field changes', () => {
      const propsWithDb = {
        ...defaultProps,
        useOwnDb: true,
      };
      
      render(<OnboardingStage2 {...propsWithDb} />);
      
      const connectionStringInput = screen.getByPlaceholderText('Connection String');
      fireEvent.change(connectionStringInput, { target: { value: 'mongodb://localhost:27017' } });
      
      expect(defaultProps.onConnectionChange).toHaveBeenCalledWith('connectionString', 'mongodb://localhost:27017');
    });

    it('displays current connection values', () => {
      const propsWithValues = {
        ...defaultProps,
        useOwnDb: true,
        connection: {
          connectionString: 'mongodb://localhost:27017',
          dbName: 'testdb',
          username: 'testuser',
          password: 'testpass',
        },
      };
      
      render(<OnboardingStage2 {...propsWithValues} />);
      
      expect(screen.getByDisplayValue('mongodb://localhost:27017')).toBeInTheDocument();
      expect(screen.getByDisplayValue('testdb')).toBeInTheDocument();
      expect(screen.getByDisplayValue('testuser')).toBeInTheDocument();
      expect(screen.getByDisplayValue('testpass')).toBeInTheDocument();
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
      
      expect(screen.getByDisplayValue('example.com')).toBeInTheDocument();
    });

    it('shows progress correctly', () => {
      const propsWithProgress = {
        ...defaultProps,
        progress: 50,
      };
      
      render(<CompleteStage {...propsWithProgress} />);
      
      expect(screen.getByText('50%')).toBeInTheDocument();
      expect(screen.getByText('Verifying...')).toBeInTheDocument();
    });

    it('renders progress bar', () => {
      const propsWithProgress = {
        ...defaultProps,
        progress: 75,
      };
      
      render(<CompleteStage {...propsWithProgress} />);
      
      const progressBar = screen.getByText('75%');
      expect(progressBar).toBeInTheDocument();
    });
  });
});
