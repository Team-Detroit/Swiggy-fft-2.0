import { Link } from 'react-router-dom';
import CravelyLogo from '../../components/branding/CravelyLogo';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#FFF8F0] flex flex-col justify-center px-4 py-10 sm:px-6 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#FF6B2B]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-[#FBBF24]/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="mb-4 inline-block">
            <CravelyLogo size={44} showWordmark showTagline />
          </Link>
          <h1 className="font-['Fraunces'] text-2xl font-bold text-[#1E1B18] sm:text-3xl">
            {title}
          </h1>
          {subtitle && <p className="mt-1.5 text-sm text-stone-600">{subtitle}</p>}
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xl shadow-orange-900/5 sm:p-8">
          {children}
        </div>

        <p className="text-center text-xs text-stone-500">
          <Link to="/" className="font-semibold text-[#E85517] hover:underline">
            ← Back to Cravely Campus Feed
          </Link>
        </p>
      </div>
    </div>
  );
}
