import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export default function CommunitiesSection() {
  const navigate = useNavigate();
  const { communities, toggleJoinCommunity } = useApp();
  const { isAuthenticated } = useAuth();

  const featured = communities.slice(0, 8);

  const handleJoin = (communityId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    toggleJoinCommunity(communityId);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
            <Users className="h-3.5 w-3.5" /> Campus Communities
          </span>
          <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900 sm:text-3xl">
            Find Your Food Tribe
          </h2>
        </div>
        <Link
          to="/app/communities"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#E85517] hover:underline"
        >
          Explore All Tribes <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((c) => (
          <motion.div
            key={c.id}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between rounded-3xl border border-orange-100 bg-white p-4 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-2xl">
                  {c.icon}
                </span>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-[#E85517]">
                  {c.category}
                </span>
              </div>
              <Link
                to={`/app/communities/${c.id}`}
                className="mt-3 block text-sm font-bold text-stone-900 hover:text-[#FF6B2B]"
              >
                {c.name}
              </Link>
              <p className="mt-1 text-xs text-stone-500 line-clamp-2">{c.description}</p>
            </div>

            <div className="mt-4 flex items-center justify-between pt-3 border-t border-stone-100">
              <Link
                to={`/app/communities/${c.id}`}
                className="text-xs font-bold text-stone-700 hover:text-[#FF6B2B]"
              >
                Preview →
              </Link>
              <button
                type="button"
                onClick={() => handleJoin(c.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  c.isJoined && isAuthenticated
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-[#1E1B18] text-white hover:bg-[#FF6B2B]'
                }`}
              >
                {c.isJoined && isAuthenticated ? 'Joined ✓' : 'Join'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
