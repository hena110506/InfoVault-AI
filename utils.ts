export function formatDate(dateStr: string): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function generateId(prefix = 'id'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function generateEmpId(existing: string[]): string {
  let max = 0;
  for (const id of existing) {
    const num = parseInt(id.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(num) && num > max) max = num;
  }
  return `EMP${String(max + 1).padStart(3, '0')}`;
}
