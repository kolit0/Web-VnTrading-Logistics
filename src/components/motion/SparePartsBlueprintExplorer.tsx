import { useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { dictionary, type Lang } from '../../i18n/dictionary';
import { useLang } from './useLang';
import { jumpToRfq } from './rfqHelper';

interface SparePartsBlueprintExplorerProps {
  initialLang?: Lang;
  children?: ReactNode;
}

const HOTSPOT_COORDS = [
  { left: '48%', top: '47%' },
  { left: '80%', top: '28%' },
  { left: '86%', top: '64%' },
  { left: '22%', top: '24%' },
  { left: '52%', top: '21%' },
  { left: '56%', top: '65%' },
] as const;

export default function SparePartsBlueprintExplorer({
  initialLang = 'es',
  children,
}: SparePartsBlueprintExplorerProps) {
  const lang = useLang(initialLang);
  const p = dictionary[lang].services.parts;
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const items = [
    { label: p.s1, sub: p.sub1 },
    { label: p.s2, sub: p.sub2 },
    { label: p.s3, sub: p.sub3 },
    { label: p.s4, sub: p.sub4 },
    { label: p.s5, sub: p.sub5 },
    { label: p.s6, sub: p.sub6 },
  ] as const;

  const activeSpec = p.specs[activeIdx] ?? p.specs[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="vn-parts-showcase">
        <div className="vn-parts-showcase__sticky">
          <div className="vn-parts-frame">
            <div className="vn-parts-media">
              {children}
              <div aria-hidden="false">
                {p.specs.map((spec, idx) => {
                  const coord = HOTSPOT_COORDS[idx];
                  const isSelected = activeIdx === idx;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      className={`vn-hotspot-pin ${isSelected ? 'is-selected' : ''}`}
                      style={{ left: coord.left, top: coord.top }}
                      aria-label={`${items[idx].label} — ${spec.title}`}
                      aria-pressed={isSelected}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <span>0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${activeSpec.id}`}
              role="tabpanel"
              className="vn-parts-spec-box"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="vn-parts-spec-box__code">{activeSpec.code}</span>
              <strong className="vn-parts-spec-box__title">{activeSpec.title}</strong>
              <p className="vn-parts-spec-box__detail">{activeSpec.detail}</p>
              <p className="vn-parts-spec-box__example">{activeSpec.example}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <div className="vn-parts-ledger" role="tablist" aria-label={p.eyebrow}>
            {items.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={p.specs[idx].id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`vn-parts-row ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="vn-parts-row__idx">0{idx + 1}</span>
                  <span className="vn-parts-row__text">
                    <span className="vn-parts-row__title">{item.label}</span>
                    <span className="vn-parts-row__sub">{item.sub}</span>
                  </span>
                  <span className="vn-parts-row__arrow" aria-hidden="true">→</span>
                </button>
              );
            })}
          </div>

          <div className="vn-parts-actions">
            <button
              type="button"
              data-magnetic=""
              className="vn-btn vn-btn--primary-cobalt"
              onClick={() =>
                jumpToRfq('spares', `[${items[activeIdx].label}] ${activeSpec.title} — `)
              }
            >
              <span>{p.quoteSpecialty}</span>
              <span aria-hidden="true">→</span>
            </button>
            <a href="#emergencias-rfq" data-magnetic="" className="vn-btn vn-btn--secondary-outline">
              <span>{p.cta}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
