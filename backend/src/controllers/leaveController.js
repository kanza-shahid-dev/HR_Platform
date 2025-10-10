import { validateLeaveDates, checkLeaveBalance } from '../utils/validation.js';
import { leaveRequests, users } from '../data/mockData.js';

export const applyForLeave = (req, res) => {
  try {
    const { startDate, endDate, type, reason } = req.body;
    const employeeId = req.userId;

    const employee = users.find(u => u.id === employeeId);
    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    const existingRequests = leaveRequests.filter(req => req.employeeId === employeeId);
    const validation = validateLeaveDates(startDate, endDate, employeeId, existingRequests);
    
    if (!validation.isValid) {
      return res.status(400).json({ error: validation.error });
    }

    const newRequest = {
      id: leaveRequests.length + 1,
      employeeId,
      employeeName: employee.name,
      startDate,
      endDate,
      type,
      reason,
      status: 'pending',
      days: validation.days,
      submittedAt: new Date().toISOString()
    };

    leaveRequests.push(newRequest);
    
    res.status(201).json({
      message: "Leave request submitted successfully",
      request: newRequest
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getPendingRequests = (req, res) => {
  try {
    const pendingRequests = leaveRequests.filter(request => request.status === 'pending');
    res.json(pendingRequests);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const approveRejectRequest = (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body;
    const managerId = req.userId;

    if (!['approve', 'reject'].includes(action)) {
      return res.status(400).json({ error: "Invalid action" });
    }

    const request = leaveRequests.find(req => req.id === parseInt(id));
    if (!request) {
      return res.status(404).json({ error: "Leave request not found" });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ error: "Request already processed" });
    }

    const employee = users.find(u => u.id === request.employeeId);
    
    if (action === 'approve') {
      if (!checkLeaveBalance(employee, request.days)) {
        return res.status(400).json({ error: "Insufficient leave balance" });
      }
      request.status = 'approved';
      employee.leaveBalance -= request.days;
    } else {
      request.status = 'rejected';
    }

    request.processedBy = managerId;
    request.processedAt = new Date().toISOString();

    res.json({
      message: `Leave request ${action}d successfully`,
      request
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};