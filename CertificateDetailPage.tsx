import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Trash2,
  FileBadge,
  Building2,
  Calendar,
  User,
  Hash,
  Award,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import type { Certificate } from '@/types';
import { deleteCertificate, getCertificateById } from '@/services/api';
import { formatDate } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { useToast } from '@/hooks/useToast';

export function CertificateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [cert, setCert] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    (async () => {
      if (!id) return;
      const c = await getCertificateById(id);
      setCert(c);
      setLoading(false);
    })();
  }, [id]);

  const handleDownload = () => {
    showToast('Demo download started.', 'info');
  };

  const handleDelete = async () => {
    if (!cert) return;
    await deleteCertificate(cert.id);
    showToast('Certificate deleted successfully', 'info');
    navigate('/certificates');
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
        <div className="card h-96 animate-pulse p-8" />
      </div>
    );
  }

  if (!cert) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <FileBadge className="h-12 w-12 text-slate-300 dark:text-slate-600" />
        <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Certificate not found</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          The certificate you're looking for doesn't exist.
        </p>
        <button onClick={() => navigate('/certificates')} className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Certificates
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/certificates')}
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Certificates
      </button>

      {/* Header card */}
      <div className="card overflow-hidden">
        <div className="relative h-32 bg-gradient-to-br from-primary-600 to-primary-900">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute bottom-0 left-1/2 h-24 w-24 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/10 blur-xl" />
        </div>
        <div className="px-6 pb-6">
          <div className="-mt-12 flex items-end justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-lg ring-4 ring-white dark:bg-slate-800 dark:ring-slate-800">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700">
                <FileBadge className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="pb-2">
              <StatusBadge status={cert.status} />
            </div>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">{cert.name}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{cert.organization}</p>
        </div>
      </div>

      {/* Details */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Certificate Details</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <DetailRow icon={Building2} label="Issuing Organization" value={cert.organization} />
            <DetailRow icon={Hash} label="Certificate ID" value={cert.certificateId} mono />
            <DetailRow icon={User} label="Recipient" value={cert.recipient} />
            <DetailRow icon={Calendar} label="Issue Date" value={formatDate(cert.issueDate)} />
            <DetailRow icon={Clock} label="Expiry Date" value={formatDate(cert.expiryDate)} />
            <DetailRow icon={Award} label="Status" value={cert.status} />
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-700">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Description</h4>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{cert.description}</p>
          </div>
        </div>

        {/* Skills sidebar */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary-50 px-3 py-1.5 text-xs font-medium text-primary-700 dark:bg-primary-900/20 dark:text-primary-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-700">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Quick Info</h4>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">ID</dt>
                <dd className="font-mono text-slate-700 dark:text-slate-300">{cert.certificateId}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Validity</dt>
                <dd className="font-medium text-slate-700 dark:text-slate-300">
                  {cert.status === 'Active' ? 'Valid' : cert.status}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button onClick={handleDownload} className="btn-primary">
          <Download className="h-4 w-4" />
          Download
        </button>
        <button onClick={() => setShowDelete(true)} className="btn-danger">
          <Trash2 className="h-4 w-4" />
          Delete
        </button>
        <button onClick={() => navigate('/certificates')} className="btn-secondary">
          <ArrowLeft className="h-4 w-4" />
          Back to Certificates
        </button>
      </div>

      <ConfirmModal
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        title="Delete Certificate"
        message={`Are you sure you want to delete "${cert.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof Building2;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700">
        <Icon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
        <p className={`mt-0.5 text-sm font-medium text-slate-900 dark:text-white ${mono ? 'font-mono' : ''}`}>
          {value}
        </p>
      </div>
    </div>
  );
}
