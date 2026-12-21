import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Calendar,
  Hash,
  Heart,
  MessageCircle,
  Plus,
  Send,
  ShoppingBag,
  Sparkles,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AvatarDisplay from '../avatar/AvatarDisplay';

const TABS = ['Feed', 'Discussions', 'Members', 'Events', 'Food Recommendations'];
const ROOMS = ['General Chat', 'Food Recommendations', 'Deals and Offers', 'Meetups', 'Food Reviews'];

export default function CommunityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    communities,
    toggleJoinCommunity,
    addDiscussionMessage,
    addCommunityRecommendation,
    posts,
    toggleLikePost,
    createPost,
    students,
    connectedIds,
    toggleConnectStudent,
    events,
    createEvent,
    startGroupOrder,
  } = useApp();

  const community = communities.find((c) => c.id === id) || communities[0];
  const [activeTab, setActiveTab] = useState('Feed');
  const [activeRoom, setActiveRoom] = useState('General Chat');
  const [chatInput, setChatInput] = useState('');
  const [postCaption, setPostCaption] = useState('');
  const [recForm, setRecForm] = useState({ dish: '', spot: '', price: 180 });
  const [quickMeetup, setQuickMeetup] = useState('Pizza Friday');

  const communityPosts = posts.filter((p) => p.communityId === community.id);
  const communityMembers = students.filter((s) => s.joinedCommunities.includes(community.id));
  const communityEvents = events.filter((e) => e.invitedCommunities?.includes(community.id));

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    addDiscussionMessage(community.id, activeRoom, chatInput);
    setChatInput('');
  };

  const handleQuickPost = (e) => {
    e.preventDefault();
    if (!postCaption.trim()) return;
    createPost({
      caption: postCaption,
      image: community.coverImage,
      foodTags: community.interests.slice(0, 2).join(', '),
      communityId: community.id,
      location: community.campusLocation,
    });
    setPostCaption('');
  };

  const handleAddRec = (e) => {
    e.preventDefault();
    if (!recForm.dish.trim() || !recForm.spot.trim()) return;
    addCommunityRecommendation(community.id, recForm);
    setRecForm({ dish: '', spot: '', price: 180 });
  };

  const handleQuickEvent = () => {
    createEvent({
      title: `${quickMeetup} · ${community.name}`,
      eventType: 'Community Gathering',
      description: `Organized inside ${community.name} for campus foodies.`,
      date: '2026-12-29',
      time: '7:30 PM',
      location: community.campusLocation,
      guestCount: 12,
      budgetPerPerson: 190,
      invitedCommunities: [community.id],
      foodPreferences: community.interests.join(', '),
    });
  };

  return (
    <div className="space-y-6">
      <Link
        to="/app/communities"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-[#FF6B2B]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Communities
      </Link>

      {/* Banner Card */}
      <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
        <div className="relative h-48 sm:h-56">
          <img
            src={community.coverImage}
            alt={community.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/20 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
            <div className="flex items-center gap-3.5">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-lg">
                {community.icon}
              </span>
              <div>
                <span className="rounded-full bg-[#FF6B2B] px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  {community.category} · {community.visibility}
                </span>
                <h1 className="mt-1 font-['Fraunces'] text-2xl font-bold sm:text-3xl">
                  {community.name}
                </h1>
                <p className="text-xs text-orange-100">
                  {community.memberCount} members · {community.campusLocation}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  startGroupOrder(community.name);
                  navigate('/app/food');
                }}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-white/95 px-4 py-2 text-xs font-bold text-stone-900 hover:bg-white cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#FF6B2B]" /> Group Order
              </button>
              <button
                type="button"
                onClick={() => toggleJoinCommunity(community.id)}
                className={`rounded-2xl px-4 py-2 text-xs font-bold cursor-pointer ${
                  community.isJoined
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#FF6B2B] text-white'
                }`}
              >
                {community.isJoined ? 'Joined ✓' : 'Join Community'}
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-b border-orange-100">
          <p className="text-sm text-stone-600 max-w-2xl">{community.description}</p>
          <div className="flex items-center gap-2 rounded-2xl bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 ring-1 ring-amber-200">
            <Trophy className="h-4 w-4 text-amber-600" />
            Weekly Challenge: {community.weeklyChallenge}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto px-4 py-2.5 bg-[#FFFBF6]">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#1E1B18] text-white'
                  : 'text-stone-600 hover:bg-orange-100/70'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          {activeTab === 'Feed' && (
            <>
              <form
                onSubmit={handleQuickPost}
                className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs flex gap-3"
              >
                <input
                  type="text"
                  value={postCaption}
                  onChange={(e) => setPostCaption(e.target.value)}
                  placeholder={`Share a dish or review with ${community.name}...`}
                  className="flex-1 rounded-2xl border border-stone-200 bg-[#FFF8F0] px-4 py-2 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-[#FF6B2B] px-5 py-2 text-xs font-bold text-white hover:bg-[#E85517] cursor-pointer"
                >
                  Post
                </button>
              </form>

              {communityPosts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-10 text-center text-sm text-stone-500">
                  No posts in this community yet. Share the first food review above!
                </div>
              ) : (
                communityPosts.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <AvatarDisplay
                        avatar={p.authorAvatar}
                        seed={p.authorId}
                        name={p.authorName}
                        size={36}
                      />
                      <div>
                        <p className="text-xs font-bold text-stone-900">{p.authorName}</p>
                        <p className="text-[11px] text-stone-500">
                          {p.location} · {p.timestamp}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-stone-700">{p.caption}</p>
                    <img
                      src={p.image}
                      alt={p.caption}
                      className="h-56 w-full rounded-2xl object-cover"
                    />
                    <div className="flex items-center gap-4 pt-1 text-xs font-bold text-stone-600">
                      <button
                        type="button"
                        onClick={() => toggleLikePost(p.id)}
                        className={`flex items-center gap-1 cursor-pointer ${
                          p.isLiked ? 'text-rose-600' : ''
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${p.isLiked ? 'fill-rose-500' : ''}`} />
                        {p.likes}
                      </button>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        {p.comments.length}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          {activeTab === 'Discussions' && (
            <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xs grid sm:grid-cols-12 min-h-[420px]">
              {/* Discord-style Room List */}
              <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-orange-100 bg-[#FFFBF6] p-3 space-y-1">
                <p className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-stone-400">
                  Discussion Rooms
                </p>
                {ROOMS.map((room) => (
                  <button
                    key={room}
                    type="button"
                    onClick={() => setActiveRoom(room)}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition cursor-pointer ${
                      activeRoom === room
                        ? 'bg-[#FF6B2B] text-white'
                        : 'text-stone-700 hover:bg-orange-100/70'
                    }`}
                  >
                    <Hash className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{room}</span>
                  </button>
                ))}
              </div>

              {/* Chat Messages */}
              <div className="sm:col-span-8 flex flex-col justify-between p-4">
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  <div className="border-b border-stone-100 pb-2">
                    <h3 className="text-sm font-bold text-stone-900"># {activeRoom}</h3>
                  </div>
                  {(community.discussions[activeRoom] || []).length === 0 ? (
                    <p className="py-10 text-center text-xs text-stone-400">
                      No messages in #{activeRoom} yet. Start the conversation!
                    </p>
                  ) : (
                    (community.discussions[activeRoom] || []).map((m) => (
                      <div key={m.id} className="rounded-2xl bg-[#FFF8F0] p-3">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-[#E85517]">{m.author}</span>
                          <span className="text-stone-400">{m.time}</span>
                        </div>
                        <p className="mt-1 text-xs text-stone-800">{m.text}</p>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleSendChat} className="mt-4 flex gap-2 border-t border-stone-100 pt-3">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={`Message #${activeRoom}...`}
                    className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none focus:border-[#FF6B2B]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-xl bg-[#1E1B18] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'Members' && (
            <div className="grid gap-3 sm:grid-cols-2">
              {communityMembers.map((m) => {
                const connected = connectedIds.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-2xl border border-orange-100 bg-white p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <AvatarDisplay
                        avatar={m.avatar}
                        seed={m.id}
                        name={m.name}
                        size={40}
                        online={m.online}
                      />
                      <div>
                        <p className="text-sm font-bold text-stone-900">{m.name}</p>
                        <p className="text-[11px] text-stone-500">{m.status}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleConnectStudent(m.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                        connected ? 'bg-emerald-50 text-emerald-700' : 'bg-[#FF6B2B] text-white'
                      }`}
                    >
                      <UserPlus className="h-3 w-3" />
                      {connected ? 'Connected' : 'Connect'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'Events' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl border border-orange-100 bg-white p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#FF6B2B]" />
                  <select
                    value={quickMeetup}
                    onChange={(e) => setQuickMeetup(e.target.value)}
                    className="rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-bold outline-none"
                  >
                    <option>Pizza Friday</option>
                    <option>Midnight Food Meetup</option>
                    <option>Cafe Hopping</option>
                    <option>Food Photography Walk</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleQuickEvent}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B2B] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> Launch Community Event
                </button>
              </div>

              {communityEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="rounded-3xl border border-orange-100 bg-white p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#E85517]">
                      {evt.eventType}
                    </span>
                    <h4 className="text-base font-bold text-stone-900">{evt.title}</h4>
                    <p className="text-xs text-stone-500">
                      {evt.date} · {evt.time} · {evt.location}
                    </p>
                  </div>
                  <Link
                    to="/app/events"
                    className="rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Food Recommendations' && (
            <div className="space-y-4">
              <form
                onSubmit={handleAddRec}
                className="rounded-3xl border border-orange-100 bg-white p-4 grid gap-2 sm:grid-cols-12"
              >
                <input
                  type="text"
                  value={recForm.dish}
                  onChange={(e) => setRecForm({ ...recForm, dish: e.target.value })}
                  placeholder="Recommended dish..."
                  className="sm:col-span-5 rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none"
                />
                <input
                  type="text"
                  value={recForm.spot}
                  onChange={(e) => setRecForm({ ...recForm, spot: e.target.value })}
                  placeholder="Campus spot / kitchen..."
                  className="sm:col-span-4 rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none"
                />
                <button
                  type="submit"
                  className="sm:col-span-3 rounded-xl bg-[#FF6B2B] py-2 text-xs font-bold text-white cursor-pointer"
                >
                  + Recommend
                </button>
              </form>

              {community.recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="flex items-center justify-between rounded-2xl border border-orange-100 bg-white p-4"
                >
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{rec.dish}</h4>
                    <p className="text-xs text-stone-500">
                      {rec.spot} · ₹{rec.price}
                    </p>
                  </div>
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#E85517]">
                    ▲ {rec.votes} votes
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Leaderboard & Rules */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-xs space-y-3">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-stone-400">
              <Award className="h-4 w-4 text-[#FF6B2B]" />
              Community Leaderboard
            </h3>
            {community.leaderboard.map((entry, idx) => (
              <div
                key={entry.name}
                className="flex items-center justify-between rounded-2xl bg-[#FFF8F0] px-3.5 py-2.5"
              >
                <div>
                  <p className="text-xs font-bold text-stone-900">
                    #{idx + 1} {entry.name}
                  </p>
                  <p className="text-[11px] text-[#E85517] font-semibold">{entry.badge}</p>
                </div>
                <span className="text-xs font-extrabold text-stone-800">{entry.points} pts</span>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-xs space-y-2.5">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-stone-400">
              <Sparkles className="h-4 w-4 text-[#FF6B2B]" />
              Community Rules
            </h3>
            <ul className="space-y-2 text-xs text-stone-600">
              {community.rules.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <span className="font-bold text-[#FF6B2B]">{i + 1}.</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
