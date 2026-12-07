import { Bell, Moon, Sun, Shield, User, Trash2, Info } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/hooks/useToast';
import { useAuth } from '@/hooks/useAuth';
import { ensureSeedData } from '@/services/api';
import { PageHeader } from '@/components/ui/PageHeader';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { useState } from 'react';

export function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [showReset, setShowReset] = useState(false);

  const handleReset = () => {
    localStorage.removeItem('infovault_certificates');
    localStorage.removeItem('infovault_employees');
    localStorage.removeItem('infovault_seeded');
    ensureSeedData();
    showToast('Demo data has been reset', 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your application preferences and account settings." />

      <div className="space-y-6 max-w-3xl">
        {/* Appearance */}
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/20">
              {theme === 'dark' ? <Moon className="h-5 w-5 text-primary-600 dark:text-primary-400" /> : <Sun className="h-5 w-5 text-primary-600 dark:text-primary-400" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Appearance</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Customize how InfoVault-AI looks</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">Dark Mode</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Toggle between light and dark theme</p>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative h-7 w-12 rounded-full transition-colors ${theme === 'dark' ? 'bg-primary-600' : 'bg-slate-300'}`}
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label="Toggle dark mode"
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${theme === 'dark' ? 'left-6' : 'left-1'}`}
              />
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-900/20">
              <Bell className="h-5 w-5 text-accent-600 dark:text-accent-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Notifications</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Manage your notification preferences</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <ToggleRow
              label="Push Notifications"
              description="Receive in-app notifications"
              value={notifications}
              onChange={setNotifications}
            />
            <ToggleRow
              label="Email Alerts"
              description="Get notified about certificate expiry via email"
              value={emailAlerts}
              onChange={setEmailAlerts}
            />
          </div>
        </div>

        {/* Account */}
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 dark:bg-green-900/20">
              <User className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Account Settings</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account information</p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Account Email</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
              </div>
              <Shield className="h-5 w-5 text-green-500" />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Username</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">@{user?.username}</p>
              </div>
              <Shield className="h-5 w-5 text-green-500" />
            </div>
          </div>
        </div>

        {/* Demo data */}
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-900/20">
              <Info className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Demo Data</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Reset demo certificates and employees</p>
            </div>
          </div>
          <div className="mt-4">
            <button onClick={() => setShowReset(true)} className="btn-secondary">
              <Trash2 className="h-4 w-4" />
              Reset Demo Data
            </button>
            <p className="mt-2 text-xs text-slate-400">
              This will restore all certificates and employees to their original demo state.
            </p>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showReset}
        onClose={() => setShowReset(false)}
        onConfirm={handleReset}
        title="Reset Demo Data"
        message="This will reset all certificates and employees to their original demo values. Your custom additions will be lost."
        confirmLabel="Reset"
        danger={true}
      />
    </div>
  );
}

function ToggleRow({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-700">
      <div>
        <p className="text-sm font-medium text-slate-900 dark:text-white">{label}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative h-7 w-12 rounded-full transition-colors ${value ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-600'}`}
        role="switch"
        aria-checked={value}
        aria-label={label}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${value ? 'left-6' : 'left-1'}`}
        />
      </button>
    </div>
  );
}
