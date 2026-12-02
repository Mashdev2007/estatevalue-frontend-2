import { Info } from 'lucide-react';

interface SyntheticNoticeProps {
  title?: string;
  message: string;
  tone?: 'info' | 'warning';
}

export function SyntheticNotice({
  title = 'Synthetic Demonstration Data',
  message,
  tone = 'info',
}: SyntheticNoticeProps) {
  const containerClasses =
    tone === 'warning'
      ? 'bg-amber-50/80 border-amber-200 text-amber-950'
      : 'bg-blue-50/70 border-blue-200 text-slate-800';

  const iconClasses =
    tone === 'warning' ? 'text-amber-700' : 'text-blue-700';

  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm ${containerClasses}`}
    >
      <Info
        className={`mt-0.5 h-4 w-4 shrink-0 ${iconClasses}`}
        aria-hidden="true"
      />
      <div className="space-y-0.5 leading-relaxed">
        <p className="font-semibold text-slate-900">{title}</p>
        <p className="text-slate-600">{message}</p>
      </div>
    </div>
  );
}
