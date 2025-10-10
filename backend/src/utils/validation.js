export const validateLeaveDates = (startDate, endDate, employeeId, existingRequests) => {
  const today = new Date().toISOString().split('T')[0];
  
  if (startDate < today) {
    return { isValid: false, error: "Cannot apply for leave in the past" };
  }
  
  if (endDate < startDate) {
    return { isValid: false, error: "End date cannot be before start date" };
  }
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  
  if (days <= 0) {
    return { isValid: false, error: "Invalid date range" };
  }
  
  // Check for overlapping requests
  const hasOverlap = existingRequests.some(request => 
    request.employeeId === employeeId && 
    request.status === 'approved' &&
    ((startDate >= request.startDate && startDate <= request.endDate) ||
     (endDate >= request.startDate && endDate <= request.endDate) ||
     (startDate <= request.startDate && endDate >= request.endDate))
  );
  
  if (hasOverlap) {
    return { isValid: false, error: "Overlapping leave request exists" };
  }
  
  return { isValid: true, days };
};

export const checkLeaveBalance = (employee, requestedDays) => {
  return employee.leaveBalance >= requestedDays;
};