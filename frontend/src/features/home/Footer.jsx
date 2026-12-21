import { Link } from 'react-router-dom';
import CravelyLogo from '../../components/branding/CravelyLogo';

export default function Footer() {
  return (
    <footer className="mt-10 rounded-3xl border border-orange-100 bg-white p-6 sm:p-8 shadow-xs">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1 space-y-2.5">
          <CravelyLogo size={34} showWordmark showTagline />
          <p className="text-xs leading-relaxed text-stone-500">
            Campus food discovery, communities, celebrations, and group planning for students.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">Discover</h3>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-stone-600">
            <li><Link to="/app/food" className="hover:text-[#FF6B2B]">Explore Food</Link></li>
            <li><Link to="/app/communities" className="hover:text-[#FF6B2B]">Communities</Link></li>
            <li><Link to="/app/events" className="hover:text-[#FF6B2B]">Events</Link></li>
            <li><Link to="/app/cravemap" className="hover:text-[#FF6B2B]">CraveMap</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">Company</h3>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-stone-600">
            <li><Link to="/app/explore" className="hover:text-[#FF6B2B]">About</Link></li>
            <li><Link to="/app/communities" className="hover:text-[#FF6B2B]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">Legal</h3>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-stone-600">
            <li><Link to="/app/profile" className="hover:text-[#FF6B2B]">Privacy Policy</Link></li>
            <li><Link to="/app/offers" className="hover:text-[#FF6B2B]">Terms and Conditions</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-orange-100 pt-4 text-[11px] text-stone-500">
        <span>© 2026 Cravely · Find Your Food. Find Your People.</span>
        <span>Sri Eshwar College of Engineering, Coimbatore</span>
      </div>
    </footer>
  );
}
