import { useState } from 'react';
import { Mail, User as UserIcon, Calendar, Pencil, Save, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { formatDate } from '@/lib/utils';
import { PageHeader } from '@/components/ui/PageHeader';

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: user?.fullName ?? '',
    email: user?.email ?? '',
    username: user?.username ?? '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email) {
      showToast('Please fill in all fields', 'error');
      return;
    }
    setSaving(true);
    await updateProfile({ fullName: form.fullName, email: form.email });
    setSaving(false);
    setEditing(false);
    showToast('Profile updated successfully', 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" subtitle="View and manage your account information." />

      {/* Profile card */}
      <div className="card overflow-hidden">
        {/* Banner */}
        <div className="relative h-32 bg-gradient-to-br from-primary-600 to-primary-900">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        </div>

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-3xl font-bold text-white shadow-lg ring-4 ring-white dark:ring-slate-800">
                {user?.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="pb-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user?.fullName}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">@{user?.username}</p>
              </div>
            </div>
            {!editing && (
              <button onClick={() => setEditing(true)} className="btn-secondary">
                <Pencil className="h-4 w-4" />
                Edit Profile
              </button>
            )}
          </div>

          {/* Details */}
          {!editing ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <DetailField icon={UserIcon} label="Full Name" value={user?.fullName ?? '—'} />
              <DetailField icon={UserIcon} label="Username" value={user?.username ?? '—'} />
              <DetailField icon={Mail} label="Email" value={user?.email ?? '—'} />
              <DetailField icon={Calendar} label="Account Created" value={user ? formatDate(user.createdAt) : '—'} />
            </div>
          ) : (
            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-text">Full Name</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="input-field mt-1.5"
                  />
                </div>
                <div>
                  <label className="label-text">Username</label>
                  <input
                    type="text"
                    value={form.username}
                    disabled
                    className="input-field mt-1.5 opacity-60"
                  />
                </div>
              </div>
              <div>
                <label className="label-text">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field mt-1.5"
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={saving} className="btn-primary">
                  <Save className="h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" onClick={() => setEditing(false)} className="btn-secondary">
                  <X className="h-4 w-4" />
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailField({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700">
        <Icon className="h-5 w-5 text-slate-500 dark:text-slate-400" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}
