import { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { STUDIO_RATING, STUDIO_REVIEW_COUNT } from '../data';

const FAQS = [
  {
    q: 'Where is A Reevive Fitness Studio located in Behala, Kolkata?',
    a: (
      <>
        A Reevive Fitness Studio (এ রিভাইভ ফিটনেস স্টুডিও) is located at <strong className="text-white">145/1, Kalipada Mukherjee Rd, Behala, Kolkata, West Bengal 700008</strong> (Google Maps Plus Code: <strong className="text-white">F8M9+F3 Kolkata, West Bengal</strong>).
      </>
    ),
  },
  {
    q: 'What are the opening and closing hours at A Reevive Fitness Studio?',
    a: (
      <>
        A Reevive Fitness Studio is open daily from <strong className="text-white">6:00 AM to 10:00 PM</strong>, Monday through Sunday, giving early-morning and evening members convenient workout windows all week.
      </>
    ),
  },
  {
    q: 'What training services and programs are offered at A Reevive Fitness Studio?',
    a: (
      <>
        The studio offers <strong className="text-white">Hyrox, CrossFit, Strength Conditioning, HIIT, Athlete Skill Upgrade, Couple-Friendly Membership Plans, Personalised Nutrition Charts, Zumba, and Yoga with Meditation</strong> led by certified trainers.
      </>
    ),
  },
  {
    q: 'Who is A Reevive Fitness Studio best suited for?',
    a: (
      <>
        With <strong className="text-white">all ages welcome, whether working out solo or as a couple</strong>, beginners and experienced athletes alike receive tailored routines customized to their pace, lifestyle, and fitness goals.
      </>
    ),
  },
  {
    q: 'Do you offer individual lockers, modern equipment, and flexible membership rates?',
    a: (
      <>
        Yes. Members have access to <strong className="text-white">individual numbered lockers, modern well-maintained equipment, clean ambience, flexible payment options, and very reasonable membership rates</strong> praised directly in Google reviews.
      </>
    ),
  },
  {
    q: 'How can I book a free trial session or contact A Reevive Fitness Studio?',
    a: (
      <>
        You can book a free trial directly through the website’s <strong className="text-white">Free Trial</strong> form or message us on WhatsApp at <strong className="text-white">+91 7044086740</strong>. Rated <strong className="text-white">{STUDIO_RATING}★ across {STUDIO_REVIEW_COUNT} Google reviews</strong>, our team responds quickly to schedule your visit.
      </>
    ),
  },
];

export default function Faq() {
  const { openTrialModal } = useStudio();
  // All answers start expanded for instant readability, accessibility, and AEO/GEO visibility
  const [openIndices, setOpenIndices] = useState(() => new Set(FAQS.map((_, i) => i)));

  const toggle = (idx) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <section id="faq" data-section="faq" className="bg-obsidian-950 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5 reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-acid">08 / LOCAL KNOWLEDGE</p>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl xl:text-6xl leading-[0.92] text-white">
              QUICK <span className="text-acid">ANSWERS</span>
            </h2>
            <p className="text-sm text-coolgray leading-relaxed">
              Essential details for Behala and South Kolkata residents planning their first workout at A Reevive Fitness Studio.
            </p>

            <div className="rounded-2xl bg-obsidian-800 border border-hairline p-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coolgray">Ready to experience the floor?</p>
              <button
                type="button"
                onClick={() => openTrialModal()}
                className="w-full flex items-center justify-between gap-3 py-3 px-4 rounded-xl bg-obsidian-950 border border-hairline hover:border-acid text-white hover:text-acid transition-colors"
              >
                <span className="font-display font-bold uppercase text-xl tracking-wide">Book Free Trial Visit</span>
                <svg className="w-4 h-4 text-acid" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-hairline reveal">
            {FAQS.map((f, i) => {
              const open = openIndices.has(i);
              return (
                <article key={f.q} className="accordion-item border-b border-hairline" data-open={open}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={open}
                      className="w-full py-5 sm:py-6 text-left flex items-center justify-between gap-4 group"
                    >
                      <span className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-white group-hover:text-acid transition-colors">
                        {f.q}
                      </span>
                      <span className="accordion-plus shrink-0 w-9 h-9 rounded-full border border-hairline text-acid inline-flex items-center justify-center transition-all duration-300">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                      </span>
                    </button>
                  </h3>
                  <div className="accordion-body">
                    <div className="overflow-hidden">
                      <p className="pb-6 text-sm sm:text-base text-coolgray leading-relaxed max-w-2xl">{f.a}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
