import { CheckCircle2, XCircle, AlertTriangle, MinusCircle } from 'lucide-react';

interface Props {
  code: number;
  text?: string;
}

export default function StatusBadge({ code, text }: Props) {
  if (code >= 200 && code < 300) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-success/10 text-success text-xs font-mono font-semibold">
        <CheckCircle2 className="w-3.5 h-3.5" />
        {code} {text || 'OK'}
      </span>
    );
  }
  if (code >= 300 && code < 400) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-warning/10 text-warning text-xs font-mono font-semibold">
        <AlertTriangle className="w-3.5 h-3.5" />
        {code} {text || 'Redirect'}
      </span>
    );
  }
  if (code >= 400) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-error/10 text-error text-xs font-mono font-semibold">
        <XCircle className="w-3.5 h-3.5" />
        {code} {text || 'Error'}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-text-muted/10 text-text-muted text-xs font-mono font-semibold">
      <MinusCircle className="w-3.5 h-3.5" />
      Unknown
    </span>
  );
}
