import axios from 'axios';

// The Backend is running on port 8080 by default in Spring Boot
const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});

const handleApiError = (error: any) => {
    if(!error.response) {
        alert("🚨 CRITICAL ERROR: Cannot connect to the backend server! Please make sure your Java Spring Boot microservice is RUNNING in IntelliJ.");
    }
    return Promise.reject(error);
};

api.interceptors.response.use(res => res, handleApiError);

export const EmployeeService = {
  getEmployees: () => api.get('/hrms/employees').then(res => res.data),
  addEmployee: (employeeData: any) => api.post('/hrms/employees', employeeData).then(res => res.data),
  deleteEmployee: (id: number) => api.delete(`/hrms/employees/${id}`).then(res => res.data)
};

export const LeaveService = {
  getLeaves: () => api.get('/hrms/leaves').then(res => res.data),
  requestLeave: (leaveData: any) => api.post('/hrms/leaves', leaveData).then(res => res.data),
  approveLeave: (id: number) => api.put(`/hrms/leaves/${id}/approve`).then(res => res.data)
};

const pmApi = axios.create({ baseURL: 'http://localhost:8082/api/v1', headers: { 'Content-Type': 'application/json' } });
pmApi.interceptors.response.use(res => res, handleApiError);

export const TaskService = {
  getTasks: () => pmApi.get('/tasks').then(res => res.data),
  addTask: (taskData: any) => pmApi.post('/tasks', taskData).then(res => res.data),
  updateTaskStatus: (id: number, status: string) => pmApi.put(`/tasks/${id}/status?status=${status}`).then(res => res.data),
  deleteTask: (id: number) => pmApi.delete(`/tasks/${id}`).then(res => res.data)
};

const financeApi = axios.create({ baseURL: 'http://localhost:8081/api/v1/finance', headers: { 'Content-Type': 'application/json' } });
financeApi.interceptors.response.use(res => res, handleApiError);

export const FinanceService = {
  getInvoices: () => financeApi.get('/invoices').then(res => res.data),
  addInvoice: (data: any) => financeApi.post('/invoices', data).then(res => res.data),
  deleteInvoice: (id: number) => financeApi.delete(`/invoices/${id}`).then(res => res.data),
  getExpenses: () => financeApi.get('/expenses').then(res => res.data),
  addExpense: (data: any) => financeApi.post('/expenses', data).then(res => res.data),
  deleteExpense: (id: number) => financeApi.delete(`/expenses/${id}`).then(res => res.data)
};

const timesheetApi = axios.create({ baseURL: 'http://localhost:8083/api/v1', headers: { 'Content-Type': 'application/json' } });
timesheetApi.interceptors.response.use(res => res, handleApiError);

export const TimesheetService = {
  getTimesheets: () => timesheetApi.get('/timesheets').then(res => res.data),
  addTimesheet: (data: any) => timesheetApi.post('/timesheets', data).then(res => res.data),
  deleteTimesheet: (id: number) => timesheetApi.delete(`/timesheets/${id}`).then(res => res.data)
};

const legalApi = axios.create({ baseURL: 'http://localhost:8084/api/v1/legal', headers: { 'Content-Type': 'application/json' } });
legalApi.interceptors.response.use(res => res, handleApiError);

export const LegalService = {
  getContracts: () => legalApi.get('/contracts').then(res => res.data),
  addContract: (data: any) => legalApi.post('/contracts', data).then(res => res.data),
  deleteContract: (id: number) => legalApi.delete(`/contracts/${id}`).then(res => res.data),
  getDocs: () => legalApi.get('/compliance').then(res => res.data),
  addDoc: (data: any) => legalApi.post('/compliance', data).then(res => res.data),
  deleteDoc: (id: number) => legalApi.delete(`/compliance/${id}`).then(res => res.data),
  approveDoc: (id: number) => legalApi.put(`/compliance/${id}/approve`).then(res => res.data)
};

export default api;
