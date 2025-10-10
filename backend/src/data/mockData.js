export const users = [
  {
    id: 2,
    name: "Kanza Manager",
    email: "kanza@company.com",
    password: "password123",
    role: "manager",
    leaveBalance: 20
  },
  {
    id: 1,
    name: "Employee 1",
    email: "employee1@company.com",
    password: "password123",
    role: "employee",
    leaveBalance: 15
  },
  {
    id: 3,
    name: "Employee 2", 
    email: "employee2@company.com",
    password: "password123",
    role: "employee",
    leaveBalance: 10
  }
];

export let leaveRequests = [
  {
    id: 1,
    employeeId: 2, 
    employeeName: "Employee 1",
    startDate: "2025-02-15",
    endDate: "2025-02-16",
    type: "annual",
    reason: "Family vacation",
    status: "pending",
    days: 2,
    submittedAt: "2025-02-10T09:00:00Z"
  }
];