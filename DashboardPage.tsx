import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FileBadge,
  Users,
  Bot,
  FolderOpen,
  Upload,
  ArrowRight,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import type { Certificate, Employee } from '@/types';
import { getCertificates, getEmployees } from '@/services/api';
import { formatDate } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAuth } from '@/hooks/useAuth';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: typeof FileBadge;
  gradient: string;
  delay: number;
}

function StatCard({ label, value, icon: Icon, gradient, delay }: StatCardProps) {
  return (
    <div
      className="card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [certs, emps] = await Promise.all([getCertificates(), getEmployees()]);
      setCertificates(certs);
      setEmployees(emps);
      setLoading(false);
    })();
  }, []);

  const recentCerts = certificates.slice(0, 5);
  const totalQueries = 24; // mock static value per spec

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Welcome back, {user?.fullName}. Here's what's happening in your vault.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Certificates" value={loading ? '—' : certificates.length} icon={FileBadge} gradient="from-blue-500 to-blue-600" delay={0} />
        <StatCard label="Employees" value={loading ? '—' : employees.length} icon={Users} gradient="from-accent-500 to-accent-600" delay={50} />
        <StatCard label="Information Queries" value={totalQueries} icon={Bot} gradient="from-primary-500 to-primary-600" delay={100} />
        <StatCard label="Documents" value={loading ? '—' : certificates.length} icon={FolderOpen} gradient="from-green-500 to-green-600" delay={150} />
      </div>

      {/* AI promo card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 p-6 shadow-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-32 w-32 rounded-full bg-accent-400/20 blur-2xl" />
        <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Need information from your certificates?</h3>
              <p className="mt-1 text-sm text-primary-100">
                Ask InfoVault AI to instantly find details about your certificates and employee records.
              </p>
            </div>
          </div>
          <Link
            to="/ai-assistant"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 shadow-md transition-transform hover:scale-105"
          >
            <Bot className="h-4 w-4" />
            Ask InfoVault AI
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent certificates */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Certificates</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Your latest stored certificates</p>
            </div>
            <Link to="/certificates" className="btn-ghost text-xs">
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 animate-pulse">
                  <div className="h-10 w-10 rounded-xl bg-slate-200 dark:bg-slate-700" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
                    <div className="h-2 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
                  </div>
                </div>
              ))
            ) : (
              recentCerts.map((cert) => (
                <Link
                  key={cert.id}
                  to={`/certificates/${cert.id}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition-all hover:border-primary-200 hover:bg-primary-50/50 dark:border-slate-700 dark:hover:border-primary-700 dark:hover:bg-primary-900/10"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
                    <FileBadge className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{cert.name}</p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {cert.organization} • {formatDate(cert.issueDate)}
                    </p>
                  </div>
                  <StatusBadge status={cert.status} />
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Actions</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Common tasks</p>
          <div className="mt-4 space-y-2.5">
            <button
              onClick={() => navigate('/certificates')}
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left transition-all hover:border-primary-200 hover:bg-primary-50/50 dark:border-slate-700 dark:hover:border-primary-700 dark:hover:bg-primary-900/10"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <Upload className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Upload Certificate</span>
            </button>
            <Link
              to="/ai-assistant"
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 transition-all hover:border-primary-200 hover:bg-primary-50/50 dark:border-slate-700 dark:hover:border-primary-700 dark:hover:bg-primary-900/10"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-900/20">
                <Bot className="h-4 w-4 text-primary-600 dark:text-primary-400" />
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Ask AI</span>
            </Link>
            <Link
              to="/employees"
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 transition-all hover:border-primary-200 hover:bg-primary-50/50 dark:border-slate-700 dark:hover:border-primary-700 dark:hover:bg-primary-900/10"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 dark:bg-accent-900/20">
                <Users className="h-4 w-4 text-accent-600 dark:text-accent-400" />
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Add Employee</span>
            </Link>
            <Link
              to="/employees"
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 transition-all hover:border-primary-200 hover:bg-primary-50/50 dark:border-slate-700 dark:hover:border-primary-700 dark:hover:bg-primary-900/10"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 dark:bg-green-900/20">
                <FolderOpen className="h-4 w-4 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">View Employees</span>
            </Link>
          </div>

          {/* Mini stats */}
          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-700">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span>{totalQueries} AI queries processed this month</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
