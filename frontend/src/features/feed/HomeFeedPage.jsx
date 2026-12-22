import { useState } from 'react';
import {
  Bookmark,
  Heart,
  ImagePlus,
  MessageCircle,
  Plus,
  Share2,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CAMPUS_LOCATIONS } from '../../data/campusMapData';
import { STORIES } from '../../data/studentsData';
import AvatarDisplay from '../avatar/AvatarDisplay';
import HeroSection from '../home/HeroSection';
import NearbyRestaurantsSection from '../food/NearbyRestaurantsSection';
import FoodDiscoverySection from '../home/FoodDiscoverySection';
import CampusSocialSection from '../home/CampusSocialSection';
import CraveMapPreview from '../home/CraveMapPreview';
import CommunitiesSection from '../home/CommunitiesSection';
import CampusEventsSection from '../home/CampusEventsSection';
import FinalCTA from '../home/FinalCTA';
import Footer from '../home/Footer';

export default function HomeFeedPage() {
  const {
    currentUser,
    posts,
    createPost,
    toggleLikePost,
    toggleSavePost,
    addPostComment,
    communities,
    toggleJoinCommunity,
    connectedIds,
    toggleConnectStudent,
    showToast,
  } = useApp();

  const [activeStory, setActiveStory] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});
  const [openComments, setOpenComments] = useState({});

  const [postForm, setPostForm] = useState({
    caption: '',
    image: '',
    foodTags: 'Pizza, Cheese Burst',
    communityId: communities[0]?.id || 'pizza-lovers',
    location: CAMPUS_LOCATIONS[0].name,
  });

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPostForm((prev) => ({ ...prev, image: String(reader.result) }));
    };
    reader.readAsDataURL(file);
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (postForm.caption.trim().length < 5) {
      showToast('Write a short caption (5+ chars) for your food post.', 'error');
      return;
    }
    createPost(postForm);
    setShowCreateModal(false);
    setPostForm({
      caption: '',
      image: '',
      foodTags: 'Pizza, Cheese Burst',
      communityId: communities[0]?.id || 'pizza-lovers',
      location: CAMPUS_LOCATIONS[0].name,
    });
  };

  return (
    <div className="space-y-12">
      {/* Immersive Hero */}
      <HeroSection />

      {/* Nearby Restaurants Around Student's Institution */}
      <NearbyRestaurantsSection limit={6} />

      {/* What's Cooking Around Campus? */}
      <FoodDiscoverySection />

      {/* Food Tastes Better Together */}
      <CampusSocialSection />

      {/* Your Campus Has a Food Scene */}
      <CraveMapPreview />

      {/* Find Your Food Tribe */}
      <CommunitiesSection />

      {/* Campus Food Events */}
      <CampusEventsSection />

      {/* Live Campus Feed & Stories */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
              Community Feed
            </span>
            <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900">
              Stories &amp; Latest Campus Drops
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#1E1B18] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#FF6B2B] cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Share Food Post
          </button>
        </div>

        {/* Stories Ring Bar */}
        <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-4 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="flex shrink-0 flex-col items-center gap-1.5 cursor-pointer group"
            >
              <div className="flex h-15 w-15 items-center justify-center rounded-full border-2 border-dashed border-[#FF6B2B] bg-orange-50 text-[#FF6B2B] group-hover:bg-orange-100">
                <Plus className="h-6 w-6" />
              </div>
              <span className="text-[11px] font-bold text-stone-700">Your Story</span>
            </button>

            {STORIES.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setActiveStory(story)}
                className="flex shrink-0 flex-col items-center gap-1.5 cursor-pointer group"
              >
                <div className="rounded-full bg-gradient-to-tr from-[#FF6B2B] via-[#FF5A5F] to-[#FBBF24] p-[2.5px] transition group-hover:scale-105">
                  <div className="rounded-full border-2 border-white">
                    <AvatarDisplay avatar={story.avatar} seed={story.studentId} name={story.name} size={52} />
                  </div>
                </div>
                <span className="text-[11px] font-bold text-stone-700">{story.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Social Food Feed */}
      <div className="space-y-5">
        {posts.map((post) => {
          const comm = communities.find((c) => c.id === post.communityId);
          const isConnected = connectedIds.includes(post.authorId);
          const commentsOpen = openComments[post.id];

          return (
            <article
              key={post.id}
              className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xs"
            >
              {/* Post Header */}
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3">
                  <AvatarDisplay
                    avatar={post.authorAvatar}
                    seed={post.authorId}
                    name={post.authorName}
                    size={40}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-stone-900">{post.authorName}</h3>
                      {post.authorId !== currentUser.id && (
                        <button
                          type="button"
                          onClick={() => toggleConnectStudent(post.authorId)}
                          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                            isConnected
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-orange-50 text-[#E85517]'
                          }`}
                        >
                          <UserPlus className="h-2.5 w-2.5" />
                          {isConnected ? 'Connected' : 'Follow'}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-stone-500">
                      {post.location} · {post.timestamp}
                    </p>
                  </div>
                </div>

                {comm && (
                  <button
                    type="button"
                    onClick={() => toggleJoinCommunity(comm.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer ${
                      comm.isJoined
                        ? 'bg-stone-100 text-stone-700'
                        : 'bg-orange-50 text-[#E85517] hover:bg-orange-100'
                    }`}
                  >
                    {comm.icon} {comm.isJoined ? comm.name : `Join ${comm.name}`}
                  </button>
                )}
              </div>

              {/* Post Image */}
              <div className="relative max-h-[420px] overflow-hidden bg-stone-100">
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Actions & Caption */}
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                        post.isLiked ? 'text-rose-600' : 'text-stone-700 hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${post.isLiked ? 'fill-rose-500' : ''}`} />
                      {post.likes}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenComments((prev) => ({ ...prev, [post.id]: !prev[post.id] }))
                      }
                      className="flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-[#FF6B2B] cursor-pointer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      {post.comments.length}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        showToast('Post link copied to share!');
                      }}
                      className="flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-[#FF6B2B] cursor-pointer"
                    >
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSavePost(post.id)}
                    className={`cursor-pointer ${
                      post.isSaved ? 'text-[#FF6B2B]' : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    <Bookmark className={`h-5 w-5 ${post.isSaved ? 'fill-[#FF6B2B]' : ''}`} />
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-stone-800">
                  <span className="font-bold mr-1.5">{post.authorName}</span>
                  {post.caption}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {post.foodTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#E85517]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Comments Section */}
                {(commentsOpen || post.comments.length > 0) && (
                  <div className="space-y-2 border-t border-stone-100 pt-3">
                    {post.comments.map((c) => (
                      <p key={c.id} className="text-xs text-stone-700">
                        <strong className="text-stone-900 mr-1.5">{c.author}</strong>
                        {c.text}
                        <span className="ml-2 text-[10px] text-stone-400">{c.time}</span>
                      </p>
                    ))}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        addPostComment(post.id, commentInputs[post.id] || '');
                        setCommentInputs((prev) => ({ ...prev, [post.id]: '' }));
                      }}
                      className="flex gap-2 pt-1"
                    >
                      <input
                        type="text"
                        value={commentInputs[post.id] || ''}
                        onChange={(e) =>
                          setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                        }
                        placeholder="Add a comment..."
                        className="flex-1 rounded-full border border-stone-200 bg-[#FFF8F0] px-3.5 py-1.5 text-xs outline-none focus:border-[#FF6B2B] focus:bg-white"
                      />
                      <button
                        type="submit"
                        className="rounded-full bg-stone-900 px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                      >
                        Reply
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Final CTA & Footer */}
      <FinalCTA />
      <Footer />

      {/* Story Viewer Modal */}
      {activeStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-stone-900 text-white shadow-2xl">
            <img
              src={activeStory.image}
              alt={activeStory.caption}
              className="h-[460px] w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-4">
              <div className="flex items-center gap-2.5">
                <AvatarDisplay
                  avatar={activeStory.avatar}
                  seed={activeStory.studentId}
                  name={activeStory.name}
                  size={36}
                />
                <div>
                  <p className="text-xs font-bold">{activeStory.name}</p>
                  <p className="text-[10px] text-orange-300">{activeStory.tag}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="rounded-full bg-black/40 p-1.5 text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
              <p className="text-sm font-medium">{activeStory.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Create Post Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
                Share a Campus Food Moment
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreatePost} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-stone-700">Photo Upload or Image URL</label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={postForm.image}
                    onChange={(e) => setPostForm({ ...postForm, image: e.target.value })}
                    placeholder="Paste image URL or upload..."
                    className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none"
                  />
                  <label className="inline-flex items-center gap-1 rounded-xl bg-orange-50 px-3 py-2 text-xs font-bold text-[#E85517] cursor-pointer">
                    <ImagePlus className="h-4 w-4" />
                    Upload
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                {postForm.image && (
                  <img
                    src={postForm.image}
                    alt="Preview"
                    className="mt-2 h-32 w-full rounded-2xl object-cover"
                  />
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700">Caption</label>
                <textarea
                  rows={3}
                  value={postForm.caption}
                  onChange={(e) => setPostForm({ ...postForm, caption: e.target.value })}
                  placeholder="How was the food? Who were you with?"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700">Community</label>
                  <select
                    value={postForm.communityId}
                    onChange={(e) => setPostForm({ ...postForm, communityId: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none"
                  >
                    {communities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700">Location</label>
                  <select
                    value={postForm.location}
                    onChange={(e) => setPostForm({ ...postForm, location: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none"
                  >
                    {CAMPUS_LOCATIONS.map((l) => (
                      <option key={l.id}>{l.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700">Food Tags</label>
                <input
                  type="text"
                  value={postForm.foodTags}
                  onChange={(e) => setPostForm({ ...postForm, foodTags: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white hover:bg-[#E85517] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" /> Publish Post
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
