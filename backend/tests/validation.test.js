import { validateLeaveDates } from '../src/utils/validation.js';

describe('Leave Validation', () => {
  test('should reject past dates', () => {
    const pastDate = '2023-01-01';
    const result = validateLeaveDates(pastDate, '2025-01-02', 1, []);
    expect(result.isValid).toBe(false);
    expect(result.error).toContain('past');
  });

});
