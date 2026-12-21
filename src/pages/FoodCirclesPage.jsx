import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquarePlus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const CIRCLE_CATEGORIES = ['All', 'Joined', 'Spice & Heat', 'Comfort Food', 'Budget Hacks', 'Late Night'];

export default function FoodCirclesPage() {
  const navigate = useNavigate();
  const {
    communities,
    toggleJoinCommunity,
    createCommunity,
    addCommunityPost,
    initiateGroupOrder,
  } = useApp();

  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [activeCircleId, setActiveCircleId] = useState(() => communities[0]?.id || null);

  // Create community modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCircle, setNewCircle] = useState({
    name: '',
    tagline: '',
    category: 'Comfort Food',
    description: '',
  });
  const [circleError, setCircleError] = useState('');

  // Post recommendation form
  const [postForm, setPostForm] = useState({ dish: '', comment: '', rating: 5 });
  const [postError, setPostError] = useState('');

  const filteredCircles = useMemo(() => {
    return communities.filter((c) => {
      const matchesSearch =
        !search.trim() ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.tagline.toLowerCase().includes(search.toLowerCase());
      const matchesCat =
        filterCat === 'All'
          ? true
          : filterCat === 'Joined'
          ? c.isJoined
          : c.category === filterCat;
      return matchesSearch && matchesCat;
    });
  }, [communities, search, filterCat]);

  const activeCircle =
    communities.find((c) => c.id === activeCircleId) || filteredCircles[0] || null;

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (newCircle.name.trim().length < 3 || newCircle.tagline.trim().length < 5) {
      setCircleError('Please enter a circle name (3+ chars) and a catchy tagline.');
      return;
    }
    const created = createCommunity(newCircle);
    setActiveCircleId(created.id);
    setNewCircle({ name: '', tagline: '', category: 'Comfort Food', description: '' });
    setCircleError('');
    setShowCreateModal(false);
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!activeCircle) return;
    if (!postForm.dish.trim() || !postForm.comment.trim()) {
      setPostError('Please include both a dish name and your recommendation note.');
      return;
    }
    addCommunityPost(activeCircle.id, postForm);
    setPostForm({ dish: '', comment: '', rating: 5 });
    setPostError('');
  };

  const handleStartGroupOrder = (circleName) => {
    initiateGroupOrder(circleName);
    navigate('/taste-studio');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <Users className="h-3.5 w-3.5" />
            Food Circles · Campus Tribes
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900 sm:text-4xl">
            Find Your Food Tribe
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Join student food communities, swap custom dish hacks, and kick off group orders together.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#F59E0B] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 hover:brightness-105 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Create Circle
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-4 rounded-3xl border border-orange-100 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CIRCLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                filterCat === cat
                  ? 'bg-[#FF6B2B] text-white'
                  : 'bg-orange-50/70 text-stone-700 hover:bg-orange-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search circles..."
            className="w-full sm:w-64 rounded-full border border-stone-200 bg-stone-50 py-1.5 pr-4 pl-9 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
          />
        </div>
      </div>

      {/* Grid + Active Circle Feed */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          {filteredCircles.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-10 text-center">
              <p className="font-bold text-stone-800">No Food Circles found</p>
              <p className="mt-1 text-sm text-stone-500">Create a new one for your hostel or club!</p>
            </div>
          ) : (
            filteredCircles.map((circle) => {
              const isSelected = activeCircle?.id === circle.id;
              return (
                <div
                  key={circle.id}
                  onClick={() => setActiveCircleId(circle.id)}
                  className={`cursor-pointer overflow-hidden rounded-3xl border bg-white transition ${
                    isSelected
                      ? 'border-[#FF6B2B] ring-2 ring-[#FF6B2B]/20 shadow-lg'
                      : 'border-orange-100 hover:border-orange-300 shadow-xs'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row">
                    <img
                      src={circle.bannerImage}
                      alt={circle.name}
                      className="h-36 w-full sm:h-auto sm:w-36 object-cover shrink-0"
                    />
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E85517]">
                            {circle.category}
                          </span>
                          <span className="text-xs font-semibold text-stone-500">
                            {circle.memberCount} members
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-bold text-stone-900">{circle.name}</h3>
                        <p className="mt-0.5 text-xs text-stone-500">{circle.tagline}</p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleJoinCommunity(circle.id);
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                            circle.isJoined
                              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100'
                              : 'bg-stone-900 text-white hover:bg-stone-800'
                          }`}
                        >
                          {circle.isJoined ? (
                            <>
                              <UserCheck className="h-3.5 w-3.5" /> Joined
                            </>
                          ) : (
                            <>
                              <UserPlus className="h-3.5 w-3.5" /> Join Circle
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStartGroupOrder(circle.name);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#E85517] hover:bg-orange-100 cursor-pointer"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Group Order
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Active Circle Feed & Recommendation Form */}
        <div className="lg:col-span-6">
          {activeCircle && (
            <div className="sticky top-24 rounded-3xl border border-orange-200/80 bg-white p-6 shadow-xl shadow-orange-900/5 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E85517]">
                    {activeCircle.category} · {activeCircle.memberCount} Students
                  </span>
                  <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900">
                    {activeCircle.name}
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">{activeCircle.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleStartGroupOrder(activeCircle.name)}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#E85517] cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Initiate Group Order
                </button>
              </div>

              {/* Share Recommendation Form */}
              <form onSubmit={handlePostSubmit} className="rounded-2xl bg-[#FFFBF5] p-4 border border-orange-100 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                  <MessageSquarePlus className="h-4 w-4 text-[#FF6B2B]" />
                  Share a Dish Recommendation
                </div>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  <input
                    type="text"
                    value={postForm.dish}
                    onChange={(e) => setPostForm({ ...postForm, dish: e.target.value })}
                    placeholder="Dish & custom combo..."
                    className="sm:col-span-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                  />
                  <select
                    value={postForm.rating}
                    onChange={(e) => setPostForm({ ...postForm, rating: Number(e.target.value) })}
                    className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-[#FF6B2B]"
                  >
                    <option value={5}>★★★★★ (5/5)</option>
                    <option value={4}>★★★★☆ (4/5)</option>
                    <option value={3}>★★★☆☆ (3/5)</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={postForm.comment}
                  onChange={(e) => setPostForm({ ...postForm, comment: e.target.value })}
                  placeholder="Why should your tribe try this?"
                  className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
                {postError && <p className="text-xs font-semibold text-rose-600">{postError}</p>}
                <button
                  type="submit"
                  className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
                >
                  Post Recommendation
                </button>
              </form>

              {/* Posts Feed */}
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Community Recommendations ({activeCircle.posts.length})
                </h3>
                {activeCircle.posts.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-stone-200 p-6 text-center text-sm text-stone-500">
                    No recommendations yet. Be the first student to post!
                  </p>
                ) : (
                  activeCircle.posts.map((post) => (
                    <div
                      key={post.id}
                      className="rounded-2xl border border-stone-100 bg-stone-50/60 p-4"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-stone-800">{post.author}</span>
                        <span className="text-stone-400">{post.timestamp}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-[#E85517]">{post.dish}</p>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600">{post.comment}</p>
                      <div className="mt-2 flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: post.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Circle Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl animate-fade-slide-up">
            <div className="flex items-center justify-between">
              <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
                Create a Food Circle
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="text-xs font-bold text-stone-700">Circle Name</label>
                <input
                  type="text"
                  value={newCircle.name}
                  onChange={(e) => setNewCircle({ ...newCircle, name: e.target.value })}
                  placeholder="e.g. Hostel 4 Chai & Samosa Club"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Tagline</label>
                <input
                  type="text"
                  value={newCircle.tagline}
                  onChange={(e) => setNewCircle({ ...newCircle, tagline: e.target.value })}
                  placeholder="Short punchy motto..."
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Category</label>
                <select
                  value={newCircle.category}
                  onChange={(e) => setNewCircle({ ...newCircle, category: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                >
                  <option>Spice & Heat</option>
                  <option>Comfort Food</option>
                  <option>Budget Hacks</option>
                  <option>Late Night</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Description</label>
                <textarea
                  rows={2}
                  value={newCircle.description}
                  onChange={(e) => setNewCircle({ ...newCircle, description: e.target.value })}
                  placeholder="What brings this food tribe together?"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              {circleError && <p className="text-xs font-semibold text-rose-600">{circleError}</p>}
              <button
                type="submit"
                className="w-full rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white hover:bg-[#E85517] cursor-pointer"
              >
                Launch Food Circle
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
