import { useEffect, useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { DIRECTIONS_URL, ADDRESS, FULL_DAY_NAMES, WAVE_DATA, WAVE_HOURS, buildSmoothPath, getWaveStatus } from '../data';

const OPEN_HOUR = 6;   // 6:00 AM
const CLOSE_HOUR = 22; // 10:00 PM
const DAY_KEYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Compute live open/closed status and target weekday + hour slot (pointing to next open time when closed). */
function getLiveStudioSchedule(now) {
  if (!now) {
    return {
      isOpen: true,
      dayKey: 'Mon',
      hourIdx: 0,
      badgeText: 'Open Daily · 6:00 AM – 10:00 PM',
      infoLine: 'Monday – Sunday · 6:00 AM – 10:00 PM',
      cardHours: 'Open daily 6:00 AM – 10:00 PM',
    };
  }
  const jsDay = now.getDay();
  const hour = now.getHours();
  const todayKey = DAY_KEYS[jsDay];
  const tomorrowKey = DAY_KEYS[(jsDay + 1) % 7];
  const formattedTime = now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });

  if (hour >= OPEN_HOUR && hour < CLOSE_HOUR) {
    return {
      isOpen: true,
      dayKey: todayKey,
      hourIdx: Math.min(WAVE_HOURS.length - 1, Math.max(0, hour - OPEN_HOUR)),
      badgeText: `Open Now · ${FULL_DAY_NAMES[todayKey]} ${formattedTime} · Closes 10:00 PM`,
      infoLine: `${FULL_DAY_NAMES[todayKey]} · ${formattedTime} (Open Now)`,
      cardHours: `Open now (${FULL_DAY_NAMES[todayKey]}) · 6:00 AM – 10:00 PM`,
    };
  }

  const nextDayKey = hour < OPEN_HOUR ? todayKey : tomorrowKey;
  const whenLabel = hour < OPEN_HOUR ? 'Today' : 'Tomorrow';
  return {
    isOpen: false,
    dayKey: nextDayKey,
    hourIdx: 0,
    badgeText: `Closed Now · Opens ${whenLabel} (${FULL_DAY_NAMES[nextDayKey]}) 6:00 AM`,
    infoLine: `Next Open: ${FULL_DAY_NAMES[nextDayKey]} · 6:00 AM (Opens)`,
    cardHours: `Closed now · Opens ${whenLabel} (${FULL_DAY_NAMES[nextDayKey]}) at 6:00 AM`,
  };
}

export default function Visit() {
  const { showToast } = useStudio();
  const [now, setNow] = useState(null);
  const live = getLiveStudioSchedule(now);

  const [manualSelection, setManualSelection] = useState(null);
  const day = manualSelection ? manualSelection.day : live.dayKey;
  const hourIdx = manualSelection ? manualSelection.hourIdx : live.hourIdx;

  // Hydrate live clock after mount and refresh every 30s
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const selectDay = (d) => setManualSelection({ day: d, hourIdx: d === live.dayKey ? live.hourIdx : hourIdx });
  const selectHour = (idx) => setManualSelection({ day, hourIdx: idx });

  // Chart geometry (viewBox 900 x 250)
  const values = WAVE_DATA[day];
  const padL = 24, padR = 24, topY = 26, baseY = 205;
  const stepX = (900 - padL - padR) / (values.length - 1);
  const points = values.map((v, i) => ({ x: padL + i * stepX, y: baseY - (v / 100) * (baseY - topY), hour: WAVE_HOURS[i] }));
  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`;

  const copyStudioAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      showToast('Kalipada Mukherjee Rd address copied to clipboard!');
    } catch {
      showToast(ADDRESS);
    }
  };

  return (
    <section
      id="visit"
      data-section="visit"
      className="bg-obsidian-950 pt-20 sm:pt-28 pb-0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-14">
        <div className="rounded-2xl bg-obsidian-900 border border-hairline p-6 sm:p-8 lg:p-10 shadow-panel reveal">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-hairline">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-acid">07 / VISIT PLANNER</p>
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                    live.isOpen
                      ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300'
                      : 'bg-amber-500/10 border-amber-400/30 text-amber-300'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      live.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                    }`}
                  />
                  {live.badgeText}
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl tracking-tight text-white">
                DAILY FLOW &amp; <span className="text-acid">TRAINING WINDOWS</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select day of week for training windows">
              {Object.keys(WAVE_DATA).map((d) => (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={d === day}
                  onClick={() => selectDay(d)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    d === day
                      ? 'bg-acid text-obsidian-950 shadow-acid-sm'
                      : 'bg-obsidian-800 text-coolgray hover:text-white border border-hairline'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 bg-obsidian-800/90 border border-hairline rounded-xl px-4 py-3 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`w-2 h-2 rounded-full ${live.isOpen ? 'bg-emerald-400' : 'bg-acid'}`} />
              <span className="font-semibold text-white">
                {manualSelection
                  ? `${FULL_DAY_NAMES[day]} · ${WAVE_HOURS[hourIdx]}${hourIdx === 0 ? ' (Opens)' : ''}`
                  : live.infoLine}
              </span>
              {manualSelection && (
                <button
                  type="button"
                  onClick={() => setManualSelection(null)}
                  className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-acid/15 border border-acid/40 text-acid hover:bg-acid hover:text-obsidian-950 transition-colors"
                >
                  Reset to Live
                </button>
              )}
            </div>
            <span className="font-semibold text-acid">{getWaveStatus(values[hourIdx])}</span>
          </div>

          <div className="mt-6 relative">
            <div id="wave-chart-container" className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 900 250"
                className="w-full min-w-[540px] h-56 sm:h-64 overflow-visible"
                role="img"
                aria-label="Suggested daily training flow chart starting at 6 AM"
              >
                <defs>
                  <linearGradient id="acidWaveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C4F000" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#C4F000" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = baseY - frac * (baseY - topY);
                  return <line key={frac} x1={padL} y1={y} x2={900 - padR} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />;
                })}
                <line x1={padL} y1={baseY} x2={900 - padR} y2={baseY} stroke="rgba(255,255,255,0.14)" />
                <path d={areaPath} fill="url(#acidWaveFill)" />
                <path d={linePath} fill="none" stroke="#C4F000" strokeWidth="3" strokeLinecap="round" />
                {points.map((pt, idx) => {
                  const selected = idx === hourIdx;
                  const showLabel = idx % 2 === 0 || idx === points.length - 1;
                  return (
                    <g key={pt.hour} className="cursor-pointer" onMouseEnter={() => selectHour(idx)} onClick={() => selectHour(idx)}>
                      <rect x={pt.x - stepX / 2} y="10" width={stepX} height="230" fill="transparent" />
                      {selected && <line x1={pt.x} y1={pt.y} x2={pt.x} y2={baseY} stroke="#C4F000" strokeWidth="1.5" strokeDasharray="3 3" />}
                      {idx === 0 && <circle cx={pt.x} cy={pt.y} r="10" fill="rgba(196,240,0,0.22)" />}
                      <circle cx={pt.x} cy={pt.y} r={selected ? 6 : 3.5} fill={selected ? '#C4F000' : '#17191B'} stroke="#C4F000" strokeWidth={selected ? 2.5 : 1.5} />
                      {showLabel && (
                        <text x={pt.x} y="232" textAnchor="middle" fill={selected ? '#C4F000' : '#9CA3AF'} fontSize="11" fontFamily="Inter, sans-serif" fontWeight={selected ? '700' : '500'}>
                          {pt.hour}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-coolgray">
              <span>Hover or tap any hour marker starting at <strong className="text-white">6:00 AM</strong> to plan your solo or couple workout slot.</span>
              <span>Personalized attention — <strong className="text-acid">never just a crowd</strong></span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full border-y border-hairline bg-obsidian-900">
        <div className="w-full h-[380px] sm:h-[460px] lg:h-[540px] relative overflow-hidden">
          <iframe
            title="Google Map of A Reevive Fitness Studio, 145/1, Kalipada Mukherjee Rd, Behala, Kolkata 700008"
            src="https://maps.google.com/maps?q=A%20Reevive%20Fitness%20Studio%2C%20145%2F1%2C%20Kalipada%20Mukherjee%20Rd%2C%20Behala%2C%20Kolkata%20700008&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0 map-obsidian"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian-950/75 via-transparent to-obsidian-950/20 hidden lg:block" />
        </div>

        <div className="lg:absolute lg:inset-0 lg:pointer-events-none flex items-center">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-0">
            <div className="lg:pointer-events-auto lg:max-w-md rounded-2xl bg-obsidian-950/95 backdrop-blur-xl border border-white/15 p-6 sm:p-7 shadow-panel">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-acid">Location &amp; Studio Info</span>
                  <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-white mt-0.5 leading-none">
                    A REEVIVE FITNESS STUDIO
                  </h3>
                  <p className="text-xs text-coolgray mt-1">এ রিভাইভ ফিটনেস স্টুডিও</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-acid text-obsidian-950 font-extrabold text-xs">5.0 ★</span>
              </div>

              <div className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <svg className="w-4 h-4 text-acid shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <p className="text-white/95 leading-snug">
                    145/1, Kalipada Mukherjee Rd, Behala, Kolkata, West Bengal 700008
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-acid shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
                  <span className="font-semibold text-white">F8M9+F3 Kolkata, West Bengal</span>
                </div>

                <div className="flex items-center gap-3">
                  <svg className="w-4 h-4 text-acid shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  <span className={live.isOpen ? 'text-emerald-300 font-medium' : 'text-amber-300 font-medium'}>
                    {live.cardHours}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Get Directions</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
                </a>
                <button
                  type="button"
                  onClick={copyStudioAddress}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-obsidian-800 hover:bg-obsidian-700 border border-hairline hover:border-acid/60 text-white font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  <svg className="w-3.5 h-3.5 text-acid" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  <span>Copy Address</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
