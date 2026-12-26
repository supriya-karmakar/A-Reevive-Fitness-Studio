import { useEffect, useRef, useState } from 'react';
import { ADDRESS, DIRECTIONS_URL, SERVICES, WHATSAPP_NUMBER } from '../data';
import { useScrollLock } from '../hooks/useScrollLock';
import { WhatsAppIcon } from './SocialLinks';

const fieldCls = 'w-full rounded-xl bg-obsidian-950 border border-hairline focus:border-acid focus:outline-none text-sm text-white';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-coolgray mb-1.5';

function buildWhatsAppUrl({ name, phone, service }) {
  const message = [
    'Hi A Reevive Fitness Studio! I would like to book a Free Trial.',
    '',
    `Name: ${name.trim()}`,
    `Mobile: ${phone.trim()}`,
    `Service: ${service}`,
  ].join('\n');

  const digits = WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Custom obsidian + electric-lime service selector matching the site theme. */
function ServiceDropdown({ options, value, onChange, open, setOpen }) {
  const wrapRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(() => Math.max(0, options.findIndex((o) => o.name === value)));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open, setOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (open) {
        e.stopPropagation();
        setOpen(false);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIdx((i) => (i + 1) % options.length);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setActiveIdx((i) => (i - 1 + options.length) % options.length);
      }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else if (options[activeIdx]) {
        onChange(options[activeIdx].name);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        id="input-service"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
        className={`w-full rounded-xl bg-obsidian-950 border px-4 py-3 text-left text-sm flex items-center justify-between gap-3 transition-all focus:outline-none ${
          open ? 'border-acid shadow-acid-sm' : 'border-hairline hover:border-acid/50 focus:border-acid'
        }`}
      >
        <span className={value ? 'text-white font-medium truncate' : 'text-coolgray/60'}>
          {value || 'Select a service...'}
        </span>
        <svg
          className={`w-4 h-4 text-acid shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby="input-service"
          className="absolute left-0 right-0 mt-2 z-30 rounded-xl bg-obsidian-900 border border-acid/45 shadow-panel py-1.5 max-h-56 overflow-y-auto"
        >
          {options.map((opt, idx) => {
            const selected = opt.name === value;
            const highlighted = idx === activeIdx;
            return (
              <li
                key={opt.id}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  onChange(opt.name);
                  setOpen(false);
                }}
                className={`mx-1.5 my-0.5 px-3 py-2.5 rounded-lg cursor-pointer flex items-center justify-between gap-3 text-sm transition-colors ${
                  selected
                    ? 'bg-acid text-obsidian-950 font-bold'
                    : highlighted
                      ? 'bg-acid/15 text-acid'
                      : 'text-white/90 hover:bg-acid/15 hover:text-acid'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`font-display font-bold text-xs tracking-wider shrink-0 ${
                      selected ? 'text-obsidian-950/75' : 'text-acid'
                    }`}
                  >
                    {opt.code}
                  </span>
                  <span className="truncate">{opt.name}</span>
                </span>
                {selected && (
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function TrialModal({ initialService, onClose, onConfirmed }) {
  const matchedInitial = SERVICES.some((s) => s.name === initialService) ? initialService : '';

  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: matchedInitial,
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const nameRef = useRef(null);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  useScrollLock(true);
  useEffect(() => {
    const t = setTimeout(() => nameRef.current?.focus(), 50);
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (dropdownOpen) setDropdownOpen(false);
      else onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); };
  }, [onClose, dropdownOpen]);

  const submit = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError('Please enter your full name.');
    if (form.phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit mobile number.');
    if (!form.service) return setError('Please select a service.');

    setError('');
    const url = buildWhatsAppUrl(form);
    setWhatsappUrl(url);
    setConfirmed(true);
    onConfirmed();

    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) window.location.assign(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog" aria-modal="true" aria-labelledby="trial-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-obsidian-900 border border-white/15 shadow-panel">
        <div className="h-1 bg-acid w-full rounded-t-2xl" />

        <button type="button" onClick={onClose} aria-label="Close booking modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-obsidian-800 hover:bg-obsidian-700 border border-hairline text-coolgray hover:text-white inline-flex items-center justify-center transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {!confirmed ? (
          <div className="p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-acid">A Reevive Fitness Studio</p>
            <h3 id="trial-modal-title" className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-white mt-1">
              Reserve Your <span className="text-acid">Free Trial Pass</span>
            </h3>
            <p className="text-xs sm:text-sm text-coolgray mt-1.5">
              Enter your details below and we’ll open WhatsApp with your booking message ready to send.
            </p>

            <form className="mt-6 space-y-4" onSubmit={submit} noValidate>
              <div>
                <label htmlFor="input-name" className={labelCls}>Full Name *</label>
                <input id="input-name" ref={nameRef} type="text" required value={form.name} onChange={set('name')}
                  placeholder="e.g. Souvik Banerjee" className={`${fieldCls} px-4 py-3 placeholder-coolgray/50`} />
              </div>
              <div>
                <label htmlFor="input-phone" className={labelCls}>Mobile Number *</label>
                <input id="input-phone" type="tel" required value={form.phone} onChange={set('phone')}
                  placeholder="e.g. 98300 XXXXX" className={`${fieldCls} px-4 py-3 placeholder-coolgray/50`} />
              </div>
              <div>
                <label htmlFor="input-service" className={labelCls}>Service *</label>
                <ServiceDropdown
                  options={SERVICES}
                  value={form.service}
                  onChange={(service) => setForm((f) => ({ ...f, service }))}
                  open={dropdownOpen}
                  setOpen={setDropdownOpen}
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/25 rounded-lg px-3 py-2">{error}</p>
              )}

              <button type="submit"
                className="w-full py-3.5 rounded-xl bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-sm uppercase tracking-[0.14em] shadow-acid-sm hover:shadow-acid-glow transition-all active:scale-95 inline-flex items-center justify-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Continue to WhatsApp</span>
              </button>

              <p className="text-[11px] text-center text-coolgray">
                Stop by directly at <span className="text-white font-semibold">145/1, Kalipada Mukherjee Rd, Behala, Kolkata 700008</span>.
              </p>
            </form>
          </div>
        ) : (
          <div className="p-6 sm:p-8 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-acid/15 border border-acid/40 text-acid inline-flex items-center justify-center mb-4">
              <WhatsAppIcon className="w-8 h-8" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-acid">WhatsApp Ready</p>
            <h3 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-white mt-1">SEND YOUR MESSAGE</h3>
            <p className="text-xs sm:text-sm text-coolgray mt-2">
              Your booking details are pre-filled on WhatsApp. Tap Send in WhatsApp to confirm your trial!
            </p>

            <div className="mt-5 rounded-xl bg-obsidian-950 border border-hairline p-4 text-left text-xs sm:text-sm space-y-2">
              <div className="flex justify-between gap-2"><span className="text-coolgray">Member</span><span className="font-semibold text-white">{form.name.trim()}</span></div>
              <div className="flex justify-between gap-2"><span className="text-coolgray">Mobile</span><span className="font-semibold text-white">{form.phone.trim()}</span></div>
              <div className="flex justify-between gap-2"><span className="text-coolgray">Service</span><span className="font-semibold text-acid text-right">{form.service}</span></div>
              <div className="pt-2 border-t border-hairline text-[11px] text-coolgray">{ADDRESS}</div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-acid hover:bg-acid-hover text-obsidian-950 font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Open WhatsApp</span>
              </a>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-obsidian-800 border border-hairline text-white font-semibold text-xs uppercase tracking-wider hover:bg-obsidian-700 inline-flex items-center justify-center">
                Get Directions
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
