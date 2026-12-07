/**
 * ============================================================
 * InfoVault-AI — Mock API Service Layer
 * ============================================================
 *
 * This file simulates all backend operations using LocalStorage.
 * Every function here has a corresponding REST endpoint comment
 * for your future Spring Boot backend.
 *
 * TO CONNECT YOUR REAL BACKEND:
 *   1. Replace the LocalStorage logic in each function with
 *      fetch() calls to your Spring Boot REST API.
 *   2. Use the TODO comments as endpoint reference.
 *   3. Remove the simulateLatency() calls.
 *
 * ============================================================
 */

import type { Certificate, Employee, User } from '@/types';
import { DEMO_PASSWORD, DEMO_USER, SEED_CERTIFICATES, SEED_EMPLOYEES } from '@/data/mockData';
import { generateEmpId, generateId } from '@/lib/utils';

// ---- Storage Keys ----
const KEYS = {
  USER: 'infovault_user',
  USERS: 'infovault_users',
  AUTH: 'infovault_auth',
  CERTIFICATES: 'infovault_certificates',
  EMPLOYEES: 'infovault_employees',
  SEEDED: 'infovault_seeded',
};

// ---- Helpers ----
function simulateLatency(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---- Seeding ----
export function ensureSeedData(): void {
  if (localStorage.getItem(KEYS.SEEDED)) return;
  write(KEYS.CERTIFICATES, SEED_CERTIFICATES);
  write(KEYS.EMPLOYEES, SEED_EMPLOYEES);
  write(KEYS.USERS, [{ ...DEMO_USER, password: DEMO_PASSWORD }]);
  localStorage.setItem(KEYS.SEEDED, 'true');
}

// ============================================================
// AUTHENTICATION
// ============================================================
// TODO: Replace mock authentication with JWT authentication
// POST /api/auth/login    -> returns JWT token + user
// POST /api/auth/register -> creates user, returns JWT token
// GET /api/auth/me        -> returns current user from JWT

export async function login(username: string, password: string): Promise<User> {
  await simulateLatency();
  const users = read<Array<User & { password: string }>>(KEYS.USERS, []);
  const match = users.find((u) => u.username === username && u.password === password);
  if (!match) {
    throw new Error('Invalid username or password');
  }
  const { password: _pw, ...userWithoutPw } = match;
  write(KEYS.USER, userWithoutPw);
  write(KEYS.AUTH, true);
  return userWithoutPw;
}

export async function register(data: {
  fullName: string;
  username: string;
  email: string;
  password: string;
}): Promise<User> {
  await simulateLatency();
  const users = read<Array<User & { password: string }>>(KEYS.USERS, []);
  if (users.some((u) => u.username === data.username)) {
    throw new Error('Username already exists');
  }
  const newUser: User & { password: string } = {
    id: generateId('user'),
    fullName: data.fullName,
    username: data.username,
    email: data.email,
    createdAt: new Date().toISOString(),
    password: data.password,
  };
  users.push(newUser);
  write(KEYS.USERS, users);
  const { password: _pw, ...userWithoutPw } = newUser;
  return userWithoutPw;
}

export function getCurrentUser(): User | null {
  return read<User | null>(KEYS.USER, null);
}

export function isAuthenticated(): boolean {
  return read<boolean>(KEYS.AUTH, false);
}

export function logout(): void {
  localStorage.removeItem(KEYS.USER);
  localStorage.removeItem(KEYS.AUTH);
}

export async function updateProfile(updates: Partial<User>): Promise<User> {
  await simulateLatency(300);
  const current = read<User | null>(KEYS.USER, null);
  if (!current) throw new Error('Not authenticated');
  const updated = { ...current, ...updates };
  write(KEYS.USER, updated);
  // also update in users list
  const users = read<Array<User & { password: string }>>(KEYS.USERS, []);
  const idx = users.findIndex((u) => u.id === current.id);
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...updates };
    write(KEYS.USERS, users);
  }
  return updated;
}

// ============================================================
// CERTIFICATES
// ============================================================
// TODO: Replace with real certificate API
// GET    /api/certificates           -> list all certificates
// GET    /api/certificates/{id}      -> get certificate by id
// POST   /api/certificates           -> upload/create certificate
// PUT    /api/certificates/{id}      -> update certificate
// DELETE /api/certificates/{id}      -> delete certificate

export async function getCertificates(): Promise<Certificate[]> {
  await simulateLatency(300);
  return read<Certificate[]>(KEYS.CERTIFICATES, []);
}

export async function getCertificateById(id: string): Promise<Certificate | null> {
  await simulateLatency(200);
  const certs = read<Certificate[]>(KEYS.CERTIFICATES, []);
  return certs.find((c) => c.id === id) ?? null;
}

export async function addCertificate(data: Omit<Certificate, 'id'>): Promise<Certificate> {
  await simulateLatency(500);
  const certs = read<Certificate[]>(KEYS.CERTIFICATES, []);
  const newCert: Certificate = { ...data, id: generateId('cert') };
  certs.unshift(newCert);
  write(KEYS.CERTIFICATES, certs);
  return newCert;
}

export async function deleteCertificate(id: string): Promise<void> {
  await simulateLatency(300);
  const certs = read<Certificate[]>(KEYS.CERTIFICATES, []);
  write(KEYS.CERTIFICATES, certs.filter((c) => c.id !== id));
}

// ============================================================
// EMPLOYEES
// ============================================================
// TODO: Replace with Spring Boot API
// GET    /api/employees          -> list all employees
// GET    /api/employees/{id}     -> get employee by empId
// POST   /api/employees          -> create employee
// PUT    /api/employees/{id}     -> update employee
// DELETE /api/employees/{id}     -> delete employee

export async function getEmployees(): Promise<Employee[]> {
  await simulateLatency(300);
  return read<Employee[]>(KEYS.EMPLOYEES, []);
}

export async function getEmployeeByEmpId(empId: string): Promise<Employee | null> {
  await simulateLatency(200);
  const employees = read<Employee[]>(KEYS.EMPLOYEES, []);
  return employees.find((e) => e.empId.toLowerCase() === empId.toLowerCase()) ?? null;
}

export async function addEmployee(data: Omit<Employee, 'id' | 'empId'> & { empId?: string }): Promise<Employee> {
  await simulateLatency(500);
  const employees = read<Employee[]>(KEYS.EMPLOYEES, []);
  const empId = data.empId || generateEmpId(employees.map((e) => e.empId));
  const newEmp: Employee = { ...data, empId, id: generateId('emp') };
  employees.push(newEmp);
  write(KEYS.EMPLOYEES, employees);
  return newEmp;
}

export async function updateEmployee(id: string, updates: Partial<Employee>): Promise<Employee> {
  await simulateLatency(400);
  const employees = read<Employee[]>(KEYS.EMPLOYEES, []);
  const idx = employees.findIndex((e) => e.id === id);
  if (idx < 0) throw new Error('Employee not found');
  employees[idx] = { ...employees[idx], ...updates };
  write(KEYS.EMPLOYEES, employees);
  return employees[idx];
}

export async function deleteEmployee(id: string): Promise<void> {
  await simulateLatency(300);
  const employees = read<Employee[]>(KEYS.EMPLOYEES, []);
  write(KEYS.EMPLOYEES, employees.filter((e) => e.id !== id));
}
