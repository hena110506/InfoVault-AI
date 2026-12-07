import { useEffect, useState } from 'react';
import {
  UserPlus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Users,
  Mail,
  Phone,
  Building,
  Briefcase,
  Calendar,
  IndianRupee,
  Hash,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { Employee } from '@/types';
import {
  addEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from '@/services/api';
import { formatDate } from '@/lib/utils';
import { PageHeader } from '@/components/ui/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { EmptyState } from '@/components/ui/EmptyState';
import { useToast } from '@/hooks/useToast';

const emptyForm: Omit<Employee, 'id'> = {
  empId: '',
  fullName: '',
  email: '',
  phone: '',
  department: '',
  position: '',
  joiningDate: '',
  salary: '',
};

export function EmployeesPage() {
  const { showToast } = useToast();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [viewing, setViewing] = useState<Employee | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [searchResult, setSearchResult] = useState<{ found: boolean; employee?: Employee } | null>(null);

  useEffect(() => {
    (async () => {
      const emps = await getEmployees();
      setEmployees(emps);
      setLoading(false);
    })();
  }, []);

  const filtered = employees.filter(
    (e) =>
      e.fullName.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase()) ||
      e.empId.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearchById = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    if (!value.trim()) {
      setSearchResult(null);
      return;
    }
    const found = employees.find(
      (e) =>
        e.empId.toLowerCase() === value.toLowerCase().trim() ||
        e.fullName.toLowerCase().includes(value.toLowerCase().trim()) ||
        e.email.toLowerCase().includes(value.toLowerCase().trim()) ||
        e.department.toLowerCase().includes(value.toLowerCase().trim())
    );
    setSearchResult({ found: !!found, employee: found });
  };

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (emp: Employee) => {
    setEditing(emp);
    setForm({ ...emp });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.department || !form.position) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    setSubmitting(true);
    if (editing) {
      await updateEmployee(editing.id, form);
      showToast('Employee updated successfully', 'success');
    } else {
      await addEmployee(form);
      showToast('Employee added successfully', 'success');
    }
    const emps = await getEmployees();
    setEmployees(emps);
    setShowForm(false);
    setForm(emptyForm);
    setSubmitting(false);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteEmployee(deleteTarget.id);
    const emps = await getEmployees();
    setEmployees(emps);
    showToast('Employee deleted successfully', 'info');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Management"
        subtitle="Manage employee information from one centralized dashboard."
        action={
          <button onClick={openAdd} className="btn-primary">
            <UserPlus className="h-4 w-4" />
            Add Employee
          </button>
        }
      />

      {/* Search */}
      <div className="card p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={handleSearchById}
            placeholder="Search employee by ID, name, email, or department..."
            className="input-field pl-10"
          />
        </div>
        {searchResult && search && (
          <div className="mt-3 flex items-center gap-2 text-sm animate-fade-in">
            {searchResult.found ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-green-600 dark:text-green-400">Employee found: </span>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {searchResult.employee?.empId} — {searchResult.employee?.fullName} ({searchResult.employee?.department})
                </span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-red-500" />
                <span className="text-red-600 dark:text-red-400">Employee not found.</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Table */}
      {loading ? (
        <div className="card p-6">
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 animate-pulse">
                <div className="h-4 w-16 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-4 w-48 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700" />
              </div>
            ))}
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No employees found"
          description={search ? "No employees match your search." : "You haven't added any employees yet."}
          action={
            <button onClick={openAdd} className="btn-primary">
              <UserPlus className="h-4 w-4" />
              Add Employee
            </button>
          }
        />
      ) : (
        <div className="card overflow-hidden">
          {/* Desktop table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-700/30">
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">ID</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">Name</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">Email</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">Department</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">Position</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">Phone</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">Joining Date</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600 dark:text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filtered.map((emp) => (
                  <tr key={emp.id} className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/30">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">{emp.empId}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-xs font-semibold text-white">
                          {emp.fullName.charAt(0)}
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white">{emp.fullName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{emp.email}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{emp.position}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{emp.phone}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{formatDate(emp.joiningDate)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button onClick={() => setViewing(emp)} className="rounded-lg p-1.5 text-slate-500 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20" aria-label="View">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button onClick={() => openEdit(emp)} className="rounded-lg p-1.5 text-slate-500 hover:bg-amber-50 hover:text-amber-600 dark:hover:bg-amber-900/20" aria-label="Edit">
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button onClick={() => setDeleteTarget(emp)} className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20" aria-label="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="divide-y divide-slate-100 dark:divide-slate-700 lg:hidden">
            {filtered.map((emp) => (
              <div key={emp.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-sm font-semibold text-white">
                      {emp.fullName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{emp.fullName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{emp.empId} • {emp.department}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <p className="text-slate-500 dark:text-slate-400">{emp.email}</p>
                  <p className="text-slate-500 dark:text-slate-400">{emp.phone}</p>
                  <p className="text-slate-500 dark:text-slate-400">{emp.position}</p>
                  <p className="text-slate-500 dark:text-slate-400">Joined: {formatDate(emp.joiningDate)}</p>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => setViewing(emp)} className="btn-secondary flex-1 text-xs">View</button>
                  <button onClick={() => openEdit(emp)} className="btn-secondary flex-1 text-xs">Edit</button>
                  <button onClick={() => setDeleteTarget(emp)} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600 dark:bg-red-900/20 dark:text-red-400">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit modal */}
      <Modal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        title={editing ? 'Edit Employee' : 'Add Employee'}
        subtitle={editing ? `Update ${editing.fullName}'s information` : 'Add a new employee to the system'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Employee ID</label>
              <input
                type="text"
                value={form.empId}
                onChange={(e) => setForm({ ...form, empId: e.target.value })}
                placeholder="Auto-generated if empty"
                className="input-field mt-1.5"
                disabled={!!editing}
              />
            </div>
            <div>
              <label className="label-text">Full Name *</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Enter full name"
                className="input-field mt-1.5"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter email"
                className="input-field mt-1.5"
              />
            </div>
            <div>
              <label className="label-text">Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Enter phone number"
                className="input-field mt-1.5"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Department *</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="input-field mt-1.5"
              >
                <option value="">Select department</option>
                {['IT', 'HR', 'Finance', 'Marketing', 'Operations', 'Sales'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-text">Position *</label>
              <input
                type="text"
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
                placeholder="Enter position"
                className="input-field mt-1.5"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Joining Date</label>
              <input
                type="date"
                value={form.joiningDate}
                onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                className="input-field mt-1.5"
              />
            </div>
            <div>
              <label className="label-text">Salary</label>
              <input
                type="text"
                value={form.salary}
                onChange={(e) => setForm({ ...form, salary: e.target.value })}
                placeholder="e.g., ₹8,50,000"
                className="input-field mt-1.5"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn-primary flex-1">
              {submitting ? 'Saving...' : editing ? 'Update Employee' : 'Add Employee'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View modal */}
      <Modal isOpen={!!viewing} onClose={() => setViewing(null)} title="Employee Details" size="md">
        {viewing && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-2xl font-bold text-white shadow-lg">
                {viewing.fullName.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{viewing.fullName}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{viewing.position} • {viewing.department}</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoRow icon={Hash} label="Employee ID" value={viewing.empId} />
              <InfoRow icon={Mail} label="Email" value={viewing.email} />
              <InfoRow icon={Phone} label="Phone" value={viewing.phone} />
              <InfoRow icon={Building} label="Department" value={viewing.department} />
              <InfoRow icon={Briefcase} label="Position" value={viewing.position} />
              <InfoRow icon={Calendar} label="Joining Date" value={formatDate(viewing.joiningDate)} />
              <InfoRow icon={IndianRupee} label="Salary" value={viewing.salary || '—'} />
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirmation */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Employee"
        message={`Are you sure you want to delete ${deleteTarget?.fullName}? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-700/30">
      <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}
