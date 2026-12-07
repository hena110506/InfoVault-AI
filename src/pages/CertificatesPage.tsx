import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileBadge, Upload, Eye, Trash2, Search, FileX } from 'lucide-react';
import type { Certificate } from '@/types';
import { deleteCertificate, getCertificates, addCertificate } from '@/services/api';
import { formatDate } from '@/lib/utils';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { EmptyState } from '@/components/ui/EmptyState';
import { useToast } from '@/hooks/useToast';

const emptyForm = {
  name: '',
  organization: '',
  certificateId: '',
  recipient: 'Admin User',
  issueDate: '',
  expiryDate: '',
  skills: '',
  description: '',
};

export function CertificatesPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Certificate | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      const certs = await getCertificates();
      setCertificates(certs);
      setLoading(false);
    })();
  }, []);

  const filtered = certificates.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.organization.toLowerCase().includes(search.toLowerCase()) ||
      c.certificateId.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.organization || !form.certificateId || !form.issueDate || !form.expiryDate) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    setSubmitting(true);
    const today = new Date();
    const expiry = new Date(form.expiryDate);
    const status: Certificate['status'] =
      expiry < today ? 'Expired' : expiry.getTime() - today.getTime() < 90 * 24 * 60 * 60 * 1000 ? 'Expiring Soon' : 'Active';

    await addCertificate({
      name: form.name,
      organization: form.organization,
      certificateId: form.certificateId,
      recipient: form.recipient || 'Admin User',
      issueDate: form.issueDate,
      expiryDate: form.expiryDate,
      status,
      skills: form.skills ? form.skills.split(',').map((s) => s.trim()) : [],
      description: form.description || `Certificate in ${form.name} from ${form.organization}.`,
    });

    const certs = await getCertificates();
    setCertificates(certs);
    setForm(emptyForm);
    setShowUpload(false);
    setSubmitting(false);
    showToast('Certificate uploaded successfully', 'success');
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteCertificate(deleteTarget.id);
    const certs = await getCertificates();
    setCertificates(certs);
    showToast('Certificate deleted successfully', 'info');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Certificates"
        subtitle="Manage and access your certificates in one place."
        action={
          <button onClick={() => setShowUpload(true)} className="btn-primary">
            <Upload className="h-4 w-4" />
            Upload Certificate
          </button>
        }
      />

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search certificates..."
          className="input-field pl-10"
        />
      </div>

      {/* Certificates grid */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card h-56 animate-pulse p-6">
              <div className="h-4 w-20 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mt-3 h-5 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mt-4 h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FileX}
          title="No certificates found"
          description={search ? "No certificates match your search. Try a different query." : "You haven't uploaded any certificates yet. Click 'Upload Certificate' to get started."}
          action={
            <button onClick={() => setShowUpload(true)} className="btn-primary">
              <Upload className="h-4 w-4" />
              Upload Certificate
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <div
              key={cert.id}
              className="card group p-5 transition-all hover:-translate-y-0.5 hover:shadow-md animate-slide-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-md">
                  <FileBadge className="h-5 w-5 text-white" />
                </div>
                <StatusBadge status={cert.status} />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white line-clamp-2">{cert.name}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{cert.organization}</p>

              <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-700">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Certificate ID</span>
                  <span className="font-mono font-medium text-slate-600 dark:text-slate-300">{cert.certificateId}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Issued</span>
                  <span className="font-medium text-slate-600 dark:text-slate-300">{formatDate(cert.issueDate)}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Expires</span>
                  <span className="font-medium text-slate-600 dark:text-slate-300">{formatDate(cert.expiryDate)}</span>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => navigate(`/certificates/${cert.id}`)}
                  className="btn-secondary flex-1 text-xs"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
                <button
                  onClick={() => setDeleteTarget(cert)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600 transition-all hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload modal */}
      <Modal isOpen={showUpload} onClose={() => setShowUpload(false)} title="Upload Certificate" subtitle="Add a new certificate to your vault" size="lg">
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Certificate Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., AWS Certified Developer"
                className="input-field mt-1.5"
              />
            </div>
            <div>
              <label className="label-text">Organization *</label>
              <input
                type="text"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                placeholder="e.g., Amazon Web Services"
                className="input-field mt-1.5"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Certificate ID *</label>
              <input
                type="text"
                value={form.certificateId}
                onChange={(e) => setForm({ ...form, certificateId: e.target.value })}
                placeholder="e.g., AWS-DEV-2026-001"
                className="input-field mt-1.5"
              />
            </div>
            <div>
              <label className="label-text">Recipient</label>
              <input
                type="text"
                value={form.recipient}
                onChange={(e) => setForm({ ...form, recipient: e.target.value })}
                placeholder="Recipient name"
                className="input-field mt-1.5"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Issue Date *</label>
              <input
                type="date"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                className="input-field mt-1.5"
              />
            </div>
            <div>
              <label className="label-text">Expiry Date *</label>
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                className="input-field mt-1.5"
              />
            </div>
          </div>
          <div>
            <label className="label-text">Skills (comma-separated)</label>
            <input
              type="text"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              placeholder="e.g., Cloud Development, AWS SDK, Lambda"
              className="input-field mt-1.5"
            />
          </div>
          <div>
            <label className="label-text">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief description of the certificate"
              rows={3}
              className="input-field mt-1.5 resize-none"
            />
          </div>
          <div>
            <label className="label-text">Upload File</label>
            <div className="mt-1.5 flex items-center justify-center rounded-xl border-2 border-dashed border-slate-300 px-6 py-8 text-center transition-colors hover:border-primary-400 dark:border-slate-600">
              <div>
                <Upload className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Click to upload or drag and drop
                </p>
                <p className="mt-0.5 text-xs text-slate-400">PDF, PNG, JPG up to 10MB</p>
                <input type="file" className="mt-2 text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary-600 hover:file:bg-primary-100 dark:file:bg-primary-900/20 dark:file:text-primary-400" />
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowUpload(false)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn-primary flex-1">
              {submitting ? 'Saving...' : 'Save Certificate'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirmation */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Certificate"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
