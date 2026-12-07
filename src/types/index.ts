export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface Certificate {
  id: string;
  name: string;
  organization: string;
  certificateId: string;
  recipient: string;
  issueDate: string;
  expiryDate: string;
  status: 'Active' | 'Expired' | 'Expiring Soon';
  skills: string[];
  description: string;
}

export interface Employee {
  id: string;
  empId: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  joiningDate: string;
  salary: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
