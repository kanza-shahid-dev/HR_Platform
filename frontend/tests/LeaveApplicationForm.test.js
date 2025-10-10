import { render, screen,  } from '@testing-library/react';
import LeaveApplicationForm from '../src/components/LeaveApplicationForm';

// Mock the props
const mockOnSubmit = jest.fn();
const mockOnCancel = jest.fn();

describe('LeaveApplicationForm', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  test('renders all form fields correctly', () => {
    render(<LeaveApplicationForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    expect(screen.getByText(/start date/i)).toBeInTheDocument();
    expect(screen.getByText(/end date/i)).toBeInTheDocument();
    expect(screen.getByText(/leave type/i)).toBeInTheDocument();
    expect(screen.getByText(/reason/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit application/i })).toBeInTheDocument();
  });

  test('disables submit button when loading', () => {
    render(<LeaveApplicationForm onSubmit={mockOnSubmit} onCancel={mockOnCancel} loading={true} />);
    
    const submitButton = screen.getByRole('button', { name: /submitting.../i });
    expect(submitButton).toBeDisabled();
  });
});