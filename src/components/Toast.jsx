import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-20 right-5 z-50 lg:bottom-6">
      <div
        className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-bold shadow-xl ring-1 ${
          isError
            ? 'bg-rose-950 text-rose-50 ring-rose-500/40'
            : 'bg-[#1E1B18] text-white ring-orange-500/30'
        }`}
      >
        {isError ? (
          <AlertCircle className="h-4 w-4 text-rose-400" />
        ) : (
          <CheckCircle2 className="h-4 w-4 text-[#FF6B2B]" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
