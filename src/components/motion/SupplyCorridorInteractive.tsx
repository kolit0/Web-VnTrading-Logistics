import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { dictionary, type Lang } from '../../i18n/dictionary';
import { useLang } from './useLang';
import { jumpToRfq, type RfqPreset } from './rfqHelper';

interface SupplyCorridorInteractiveProps {
  initialLang?: Lang;
}

const SPRING_FLOW = { type: 'spring' as const, stiffness: 360, damping: 30 };

export default function SupplyCorridorInteractive({ initialLang = 'en' }: SupplyCorridorInteractiveProps) {
  const lang = useLang(initialLang);
  const a = dictionary[lang].about;
  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState<0 | 1 | 2>(1);

  const stages = [a.stage1, a.stage2, a.stage3] as const;
  const activeStage = stages[activeIndex];

  return (
    <MotionConfig reducedMotion="user">
      <div id="cadena-suministro" className="vn-corridor-wrap">
        <div className="vn-corridor-rail-head">
          <span className="vn-corridor-rail-label">{a.corridorLabel}</span>
        </div>

        <div className="vn-corridor-grid" role="tablist" aria-label={a.corridorLabel}>
          {stages.map((stage, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <motion.button
                key={stage.index}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`vn-corridor-stage ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx as 0 | 1 | 2)}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                transition={SPRING_FLOW}
              >
                <span className="vn-corridor-stage__idx">
                  {stage.index} · {stage.tag}
                </span>
                <h3 className="vn-corridor-stage__title">{stage.title}</h3>
                <p className="vn-corridor-stage__desc">{stage.desc}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${lang}-${activeStage.index}`}
            role="tabpanel"
            className="vn-corridor-console"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="vn-corridor-console__main">
              <div className="vn-corridor-console__meta">
                <span className="vn-corridor-console__badge">{activeStage.slaTag}</span>
                <span className="vn-corridor-console__eyebrow">{activeStage.deliverableLabel}</span>
              </div>
              <ul className="vn-corridor-console__list" role="list">
                {activeStage.deliverables.map((item) => (
                  <li key={item} className="vn-corridor-console__item">
                    <span className="vn-check-mark" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              data-magnetic=""
              className="vn-btn vn-btn--secondary-outline"
              onClick={() => jumpToRfq(activeStage.preset as RfqPreset)}
            >
              <span>{a.corridorCta}</span>
              <span aria-hidden="true">→</span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
