import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Compass,
  Eye,
  Flame,
  Plus,
  Search,
  Shield,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  CAMPUS_LOCATIONS,
  COMMUNITY_HOTSPOTS,
  HEATMAP_ZONES,
} from '../../data/campusMapData';
import AvatarDisplay from '../avatar/AvatarDisplay';
import { renderAvatarSvgString } from '../avatar/avatarConfig';

function MapFlyController({ targetCoords, campusCenter }) {
  const map = useMap();
  useEffect(() => {
    if (targetCoords) {
      map.flyTo(targetCoords, 17, { duration: 0.9 });
    }
  }, [targetCoords, map]);
  useEffect(() => {
    if (campusCenter) {
      map.setView(campusCenter, 16);
    }
  }, [campusCenter, map]);
  return null;
}

function createStudentIcon(student, isConnected) {
  const avatarSvg = renderAvatarSvgString(student.avatar, student.id, 38);
  return L.divIcon({
    className: 'cravely-div-icon',
    iconSize: [52, 62],
    iconAnchor: [26, 31],
    popupAnchor: [0, -28],
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;position:relative;">
        ${student.online ? '<span class="cravely-pulse-ring" style="position:absolute;top:-2px;width:46px;height:46px;border-radius:9999px;background:rgba(255,107,43,0.35);"></span>' : ''}
        <div style="position:relative;width:42px;height:42px;border-radius:9999px;padding:2px;background:${isConnected ? 'linear-gradient(135deg,#10B981,#34D399)' : 'linear-gradient(135deg,#FF6B2B,#FBBF24)'};box-shadow:0 6px 14px rgba(0,0,0,0.22);">
          <div style="width:100%;height:100%;border-radius:9999px;overflow:hidden;border:2px solid #fff;">${avatarSvg}</div>
          <span style="position:absolute;bottom:0;right:0;width:11px;height:11px;border-radius:9999px;background:${student.online ? '#10B981' : '#A8A29E'};border:2px solid #fff;"></span>
        </div>
        <span style="margin-top:2px;background:rgba(30,27,24,0.88);color:#fff;font-size:10px;font-weight:700;padding:1px 6px;border-radius:9999px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.2);">
          ${student.name.split(' ')[0]}
        </span>
      </div>
    `,
  });
}

function createHotspotIcon(iconEmoji, label) {
  return L.divIcon({
    className: 'cravely-div-icon',
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -20],
    html: `
      <div title="${label}" style="width:40px;height:40px;border-radius:14px;background:#fff;border:2px solid #FF6B2B;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 8px 18px rgba(255,107,43,0.28);">
        ${iconEmoji}
      </div>
    `,
  });
}

function createEventIcon() {
  return L.divIcon({
    className: 'cravely-div-icon',
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    popupAnchor: [0, -18],
    html: `
      <div style="width:36px;height:36px;border-radius:9999px;background:linear-gradient(135deg,#FF5A5F,#FF6B2B);color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;border:2px solid #fff;box-shadow:0 8px 18px rgba(255,90,95,0.35);">
        🎉
      </div>
    `,
  });
}

function createBuildingIcon() {
  return L.divIcon({
    className: 'cravely-div-icon',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14],
    html: `
      <div style="width:28px;height:28px;border-radius:10px;background:#1E1B18;color:#FBBF24;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,0.2);">
        🏛️
      </div>
    `,
  });
}

const HEAT_STYLES = {
  high: { color: '#FF6B2B', fillColor: '#FF6B2B', fillOpacity: 0.32 },
  moderate: { color: '#FBBF24', fillColor: '#FBBF24', fillOpacity: 0.28 },
  low: { color: '#FDBA74', fillColor: '#FDBA74', fillOpacity: 0.24 },
};

export default function CraveMapPage() {
  const navigate = useNavigate();
  const {
    selectedCampus,
    students,
    connectedIds,
    toggleConnectStudent,
    communities,
    toggleJoinCommunity,
    events,
    updateRsvp,
    createEvent,
    currentUser,
    updateUserProfile,
    showToast,
  } = useApp();

  const [filters, setFilters] = useState({
    friends: false,
    communities: true,
    hotspots: true,
    events: true,
    heatmap: true,
  });
  const [search, setSearch] = useState('');
  const [flyCoords, setFlyCoords] = useState(null);
  const [selectedStudentModal, setSelectedStudentModal] = useState(null);
  const [inviteCommunityId, setInviteCommunityId] = useState(communities[0]?.id || '');
  const [showMeetupModal, setShowMeetupModal] = useState(false);
  const [meetupForm, setMeetupForm] = useState({
    title: '',
    location: CAMPUS_LOCATIONS[0].name,
    date: '2026-12-28',
    time: '7:30 PM',
    guestCount: 8,
    budgetPerPerson: 180,
  });

  const visibleStudents = useMemo(() => {
    return students.filter((s) => {
      if (filters.friends && !connectedIds.includes(s.id)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.interests.some((i) => i.toLowerCase().includes(q)) ||
          s.status.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [students, filters.friends, connectedIds, search]);

  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    const stuMatches = students
      .filter((s) => s.name.toLowerCase().includes(q) || s.interests.some((i) => i.toLowerCase().includes(q)))
      .slice(0, 3)
      .map((s) => ({ id: s.id, label: `${s.name} · ${s.status}`, coords: s.coords, type: 'Student' }));
    const locMatches = CAMPUS_LOCATIONS.filter(
      (l) => l.name.toLowerCase().includes(q) || l.popularFor.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((l) => ({ id: l.id, label: `${l.name} (${l.type})`, coords: l.coords, type: 'Location' }));
    const hsMatches = COMMUNITY_HOTSPOTS.filter((h) => h.name.toLowerCase().includes(q))
      .slice(0, 2)
      .map((h) => ({ id: h.id, label: `${h.name} Hotspot`, coords: h.coords, type: 'Community' }));
    return [...stuMatches, ...locMatches, ...hsMatches];
  }, [search, students]);

  const handleCreateMeetup = (e) => {
    e.preventDefault();
    if (meetupForm.title.trim().length < 3) {
      showToast('Enter a meetup title (3+ chars).', 'error');
      return;
    }
    const locObj = CAMPUS_LOCATIONS.find((l) => l.name === meetupForm.location);
    createEvent({
      ...meetupForm,
      eventType: 'Community Gathering',
      description: 'Created directly from CraveMap social meetup!',
      coords: locObj?.coords || selectedCampus.center,
      foodPreferences: 'Pizza, Momos, Chai',
    });
    if (locObj) setFlyCoords(locObj.coords);
    setShowMeetupModal(false);
    setMeetupForm({
      title: '',
      location: CAMPUS_LOCATIONS[0].name,
      date: '2026-12-28',
      time: '7:30 PM',
      guestCount: 8,
      budgetPerPerson: 180,
    });
  };

  return (
    <div className="space-y-4">
      {/* Top Map Controls & Search */}
      <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-[#E85517]">
                <Flame className="h-3 w-3" /> CraveMap Live
              </span>
              {/* <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600">
                <Shield className="h-3 w-3 text-emerald-600" /> Campus Pin Mode · No GPS Tracking
              </span> */}
            </div>
            <h1 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900">
              {selectedCampus.name} Social Food Map
            </h1>
          </div>

          {/* Privacy Visibility Opt-in + Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#FFF8F0] px-3 py-1.5 text-xs font-bold text-stone-700">
              <Eye className="h-3.5 w-3.5 text-[#FF6B2B]" />
              <select
                value={currentUser.visibility}
                onChange={(e) => {
                  updateUserProfile({ visibility: e.target.value });
                }}
                aria-label="Map visibility setting"
                className="bg-transparent outline-none cursor-pointer"
              >
                <option value="campus">Campus Visible</option>
                <option value="friends">Friends Only</option>
                <option value="private">Private Mode</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setShowMeetupModal(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Create Meetup
            </button>
            <button
              type="button"
              onClick={() => setFlyCoords([10.8279, 77.0605])}
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3.5 py-2 text-xs font-bold text-stone-800 hover:bg-orange-50 cursor-pointer"
            >
              <Compass className="h-3.5 w-3.5 text-[#FF6B2B]" /> Discover Hotspots
            </button>
          </div>
        </div>

        {/* Search + Filter Pills */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute top-2.5 left-3.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students, communities, hostels or food..."
              className="w-full rounded-full border border-stone-200 bg-[#FFF8F0] py-2 pr-4 pl-10 text-xs font-medium outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-2xl border border-orange-100 bg-white p-1.5 shadow-xl z-50">
                {searchResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      setFlyCoords(res.coords);
                      setSearch('');
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-orange-50 cursor-pointer"
                  >
                    <span className="font-bold text-stone-900">{res.label}</span>
                    <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#E85517]">
                      {res.type}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { key: 'friends', label: 'Friends Only' },
              { key: 'communities', label: 'Communities' },
              { key: 'hotspots', label: 'Campus Spots' },
              { key: 'events', label: 'Events' },
              { key: 'heatmap', label: 'Trending Heatmap' },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, [f.key]: !prev[f.key] }))}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition cursor-pointer ${filters[f.key]
                    ? 'bg-[#1E1B18] text-white'
                    : 'bg-orange-50 text-stone-700 hover:bg-orange-100'
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Leaflet Map Container */}
      <div className="relative h-[540px] sm:h-[620px] w-full overflow-hidden rounded-3xl border border-orange-200/80 shadow-lg">
        <MapContainer
          center={selectedCampus.center}
          zoom={16}
          scrollWheelZoom={true}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapFlyController targetCoords={flyCoords} campusCenter={selectedCampus.center} />

          {/* Activity Heatmap Circles */}
          {filters.heatmap &&
            HEATMAP_ZONES.map((zone) => (
              <Circle
                key={zone.id}
                center={zone.coords}
                radius={zone.radius}
                pathOptions={{ ...HEAT_STYLES[zone.intensity], weight: 1.5 }}
              >
                <Popup className="cravely-popup">
                  <div className="p-3.5">
                    <span className="inline-block rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold uppercase text-[#E85517]">
                      {zone.intensity} Activity Zone
                    </span>
                    <h4 className="mt-1.5 text-sm font-bold text-stone-900">{zone.label}</h4>
                    <p className="mt-1 text-xs text-stone-600">
                      ~{zone.activeStudents} students active in this zone
                    </p>
                  </div>
                </Popup>
              </Circle>
            ))}

          {/* Campus Locations */}
          {filters.hotspots &&
            CAMPUS_LOCATIONS.map((loc) => (
              <Marker key={loc.id} position={loc.coords} icon={createBuildingIcon()}>
                <Popup className="cravely-popup">
                  <div className="p-4">
                    <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-bold uppercase text-stone-700">
                      {loc.type}
                    </span>
                    <h4 className="mt-1.5 text-sm font-bold text-stone-900">{loc.name}</h4>
                    <p className="mt-1 text-xs text-stone-600">{loc.description}</p>
                    <p className="mt-2 text-[11px] font-semibold text-[#E85517]">
                      Popular: {loc.popularFor}
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Community Hotspots */}
          {filters.communities &&
            COMMUNITY_HOTSPOTS.map((hs) => {
              const comm = communities.find((c) => c.id === hs.communityId);
              if (!comm) return null;
              return (
                <Marker
                  key={hs.id}
                  position={hs.coords}
                  icon={createHotspotIcon(comm.icon, comm.name)}
                >
                  <Popup className="cravely-popup">
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg">{comm.icon}</span>
                        <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#E85517]">
                          {comm.memberCount} members
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-bold text-stone-900">{comm.name}</h4>
                      <p className="mt-1 text-xs text-stone-600">{comm.description}</p>
                      <p className="mt-2 rounded-xl bg-[#FFF8F0] p-2 text-[11px] font-medium text-stone-700">
                        🔥 {hs.recentActivity}
                      </p>
                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => toggleJoinCommunity(comm.id)}
                          className={`flex-1 rounded-xl py-1.5 text-xs font-bold cursor-pointer ${comm.isJoined
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-[#FF6B2B] text-white'
                            }`}
                        >
                          {comm.isJoined ? 'Joined ✓' : 'Join Community'}
                        </button>
                        <Link
                          to={`/app/communities/${comm.id}`}
                          className="rounded-xl bg-stone-900 px-3 py-1.5 text-xs font-bold text-white"
                        >
                          Open
                        </Link>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}

          {/* Event Markers */}
          {filters.events &&
            events.map((evt) => (
              <Marker key={evt.id} position={evt.coords} icon={createEventIcon()}>
                <Popup className="cravely-popup">
                  <div className="p-4">
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600">
                      {evt.eventType}
                    </span>
                    <h4 className="mt-1.5 text-sm font-bold text-stone-900">{evt.title}</h4>
                    <p className="mt-1 text-xs text-stone-600">
                      {evt.date} · {evt.time} · {evt.guestCount} guests
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => updateRsvp(evt.id, evt.rsvpStatus === 'going' ? 'none' : 'going')}
                        className={`flex-1 rounded-xl py-1.5 text-xs font-bold cursor-pointer ${evt.rsvpStatus === 'going'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#FF6B2B] text-white'
                          }`}
                      >
                        {evt.rsvpStatus === 'going' ? 'Going ✓' : 'RSVP Going'}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/app/events')}
                        className="rounded-xl bg-stone-900 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Student Avatar Markers */}
          {visibleStudents.map((stu) => {
            const isConnected = connectedIds.includes(stu.id);
            return (
              <Marker
                key={stu.id}
                position={stu.coords}
                icon={createStudentIcon(stu, isConnected)}
              >
                <Popup className="cravely-popup">
                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      <AvatarDisplay
                        avatar={stu.avatar}
                        seed={stu.id}
                        name={stu.name}
                        size={48}
                        online={stu.online}
                      />
                      <div>
                        <h4 className="text-sm font-bold text-stone-900">{stu.name}</h4>
                        <p className="text-[11px] text-stone-500">{stu.college}</p>
                        <p className="text-[11px] font-bold text-[#E85517]">{stu.status}</p>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs text-stone-600 leading-relaxed">{stu.bio}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {stu.interests.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#E85517]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => toggleConnectStudent(stu.id)}
                        className={`inline-flex items-center justify-center gap-1 rounded-xl py-1.5 text-xs font-bold cursor-pointer ${isConnected
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-[#FF6B2B] text-white'
                          }`}
                      >
                        {isConnected ? (
                          <>
                            <UserCheck className="h-3.5 w-3.5" /> Connected
                          </>
                        ) : (
                          <>
                            <UserPlus className="h-3.5 w-3.5" /> Connect
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedStudentModal(stu)}
                        className="rounded-xl bg-stone-900 py-1.5 text-xs font-bold text-white cursor-pointer"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* Heatmap Legend Overlay */}
        <div className="pointer-events-auto absolute bottom-4 left-4 z-20 rounded-2xl border border-orange-100 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400">
            Activity Heatmap
          </p>
          <div className="mt-1.5 flex items-center gap-3 text-[11px] font-bold text-stone-700">
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B2B]" /> High
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" /> Moderate
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDBA74]" /> Low
            </span>
          </div>
        </div>
      </div>

      {/* Student Profile & Invite Modal */}
      {selectedStudentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <AvatarDisplay
                  avatar={selectedStudentModal.avatar}
                  seed={selectedStudentModal.id}
                  name={selectedStudentModal.name}
                  size={56}
                  online={selectedStudentModal.online}
                />
                <div>
                  <h3 className="text-lg font-bold text-stone-900">{selectedStudentModal.name}</h3>
                  <p className="text-xs text-stone-500">
                    {selectedStudentModal.handle} · {selectedStudentModal.college}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudentModal(null)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-stone-600">{selectedStudentModal.bio}</p>
            <div>
              <p className="text-xs font-bold uppercase text-stone-400">Joined Communities</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {selectedStudentModal.joinedCommunities.map((cid) => {
                  const c = communities.find((x) => x.id === cid);
                  return (
                    <span
                      key={cid}
                      className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-[#E85517]"
                    >
                      {c ? `${c.icon} ${c.name}` : cid}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FFF8F0] p-3.5 space-y-2 border border-orange-100">
              <p className="text-xs font-bold text-stone-800">Invite to a Community</p>
              <div className="flex gap-2">
                <select
                  value={inviteCommunityId}
                  onChange={(e) => setInviteCommunityId(e.target.value)}
                  className="flex-1 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold outline-none"
                >
                  {communities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const comm = communities.find((c) => c.id === inviteCommunityId);
                    showToast(`Invited ${selectedStudentModal.name} to ${comm?.name}!`);
                    setSelectedStudentModal(null);
                  }}
                  className="rounded-xl bg-[#FF6B2B] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Send Invite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Meetup Modal */}
      {showMeetupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-['Fraunces'] text-xl font-bold text-stone-900">
                Create Food Meetup on CraveMap
              </h3>
              <button
                type="button"
                onClick={() => setShowMeetupModal(false)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateMeetup} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-stone-700">Meetup Title</label>
                <input
                  type="text"
                  value={meetupForm.title}
                  onChange={(e) => setMeetupForm({ ...meetupForm, title: e.target.value })}
                  placeholder="e.g. Midnight Momo Run @ Library"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Campus Location</label>
                <select
                  value={meetupForm.location}
                  onChange={(e) => setMeetupForm({ ...meetupForm, location: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                >
                  {CAMPUS_LOCATIONS.map((l) => (
                    <option key={l.id} value={l.name}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700">Date</label>
                  <input
                    type="date"
                    value={meetupForm.date}
                    onChange={(e) => setMeetupForm({ ...meetupForm, date: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700">Time</label>
                  <input
                    type="text"
                    value={meetupForm.time}
                    onChange={(e) => setMeetupForm({ ...meetupForm, time: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white hover:bg-[#E85517] cursor-pointer"
              >
                Pin Meetup to CraveMap
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
