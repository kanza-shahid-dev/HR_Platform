import { validateLeaveDates, checkLeaveBalance } from '../src/utils/validation.js';

describe('Leave Validation', () => {
  const mockRequests = [
    {
      employeeId: 1,
      startDate: '2025-02-20',
      endDate: '2025-02-22',
      status: 'approved'
    }
  ];

  test('should reject past dates', () => {
    const pastDate = '2023-01-01';
    const result = validateLeaveDates(pastDate, '2025-01-02', 1, []);
    expect(result.isValid).toBe(false);
    expect(result.error).toContain('past');
  });

  test('should calculate correct days', () => {
    const result = validateLeaveDates('2025-02-25', '2025-02-27', 1, []);
    expect(result.isValid).toBe(true);
    expect(result.days).toBe(3);
  });

  test('should reject end date before start date', () => {
    const result = validateLeaveDates('2025-02-15', '2025-02-10', 1, []);
    expect(result.isValid).toBe(false);
    expect(result.error).toContain('before');
  });

  test('should detect overlapping requests', () => {
    const result = validateLeaveDates('2025-02-21', '2025-02-23', 1, mockRequests);
    expect(result.isValid).toBe(false);
    expect(result.error).toContain('Overlapping');
  });
  
});

describe('Leave Balance Check', () => {
  test('should approve when sufficient balance', () => {
    const employee = { leaveBalance: 10 };
    expect(checkLeaveBalance(employee, 5)).toBe(true);
  });

  test('should reject when insufficient balance', () => {
    const employee = { leaveBalance: 3 };
    expect(checkLeaveBalance(employee, 5)).toBe(false);
  });
});