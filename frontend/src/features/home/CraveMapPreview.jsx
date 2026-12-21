import { Link } from 'react-router-dom';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import { ArrowRight, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CAMPUS_LOCATIONS, COMMUNITY_HOTSPOTS } from '../../data/campusMapData';
import { renderAvatarSvgString } from '../avatar/avatarConfig';

function makeAvatarPin(student) {
  const svg = renderAvatarSvgString(student.avatar, student.id, 34);
  return L.divIcon({
    className: 'cravely-div-icon',
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    html: `<div style="width:38px;height:38px;border-radius:9999px;padding:2px;background:#FF6B2B;box-shadow:0 4px 12px rgba(0,0,0,0.2);">${svg}</div>`,
  });
}

function makeSpotPin(emoji) {
  return L.divIcon({
    className: 'cravely-div-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    html: `<div style="width:32px;height:32px;border-radius:10px;background:#fff;border:2px solid #FF6B2B;display:flex;align-items:center;justify-content:center;font-size:15px;box-shadow:0 4px 10px rgba(0,0,0,0.18);">${emoji}</div>`,
  });
}

export default function CraveMapPreview() {
  const { students, events, communities } = useApp();

  return (
    <section className="rounded-[2rem] border border-orange-100 bg-white p-5 sm:p-7 shadow-xs space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
            <MapPin className="h-3.5 w-3.5" /> Interactive Campus Map
          </span>
          <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900 sm:text-3xl">
            Your Campus Has a Food Scene.
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Explore food spots, community hotspots, and campus events around Sri Eshwar College of Engineering, Coimbatore.
          </p>
        </div>
        <Link
          to="/app/cravemap"
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#1E1B18] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#FF6B2B] transition"
        >
          Open Full CraveMap <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="h-72 sm:h-88 w-full overflow-hidden rounded-3xl border border-orange-100">
        <MapContainer
          center={[10.8279, 77.0605]}
          zoom={16}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {CAMPUS_LOCATIONS.slice(0, 5).map((loc) => (
            <Marker key={loc.id} position={loc.coords} icon={makeSpotPin('🍽️')}>
              <Popup className="cravely-popup">
                <div className="p-3">
                  <p className="text-xs font-bold text-stone-900">{loc.name}</p>
                  <p className="text-[11px] text-stone-500">{loc.popularFor}</p>
                </div>
              </Popup>
            </Marker>
          ))}

          {COMMUNITY_HOTSPOTS.slice(0, 3).map((hs) => {
            const comm = communities.find((c) => c.id === hs.communityId);
            return (
              <Marker
                key={hs.id}
                position={hs.coords}
                icon={makeSpotPin(comm?.icon || '🔥')}
              >
                <Popup className="cravely-popup">
                  <div className="p-3">
                    <p className="text-xs font-bold text-stone-900">{hs.name}</p>
                    <p className="text-[11px] text-stone-500">{hs.recentActivity}</p>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {events.slice(0, 2).map((evt) => (
            <Marker key={evt.id} position={evt.coords} icon={makeSpotPin('🎉')}>
              <Popup className="cravely-popup">
                <div className="p-3">
                  <p className="text-xs font-bold text-stone-900">{evt.title}</p>
                  <p className="text-[11px] text-stone-500">{evt.date} · {evt.location}</p>
                </div>
              </Popup>
            </Marker>
          ))}

          {students.slice(0, 6).map((stu) => (
            <Marker key={stu.id} position={stu.coords} icon={makeAvatarPin(stu)}>
              <Popup className="cravely-popup">
                <div className="p-3">
                  <p className="text-xs font-bold text-stone-900">{stu.name}</p>
                  <p className="text-[11px] text-[#E85517] font-semibold">{stu.status}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </section>
  );
}
