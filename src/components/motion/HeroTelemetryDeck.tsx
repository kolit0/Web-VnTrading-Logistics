import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { dictionary, type Lang } from '../../i18n/dictionary';
import { useLang } from './useLang';

interface HeroTelemetryDeckProps {
  mode: 'kpis' | 'dossier';
  initialLang?: Lang;
}

const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 };

export default function HeroTelemetryDeck({ mode, initialLang = 'en' }: HeroTelemetryDeckProps) {
  const lang = useLang(initialLang);
  const h = dictionary[lang].hero;
  const prefersReduced = useReducedMotion();

  const [activeStep, setActiveStep] = useState<0 | 1 | 2>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const steps = [
    { id: '01', label: h.dossierStep1, meta: h.dossierStep1Meta, detail: h.dossierStep1Detail },
    { id: '02', label: h.dossierStep2, meta: h.dossierStep2Meta, detail: h.dossierStep2Detail },
    { id: '03', label: h.dossierStep3, meta: h.dossierStep3Meta, detail: h.dossierStep3Detail },
  ] as const;

  useEffect(() => {
    if (mode !== 'dossier' || isPaused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [mode, isPaused, prefersReduced]);

  if (mode === 'kpis') {
    const kpis = [h.kpi1, h.kpi2, h.kpi3] as const;

    return (
      <MotionConfig reducedMotion="user">
        <div className="vn-kpi-strip">
          {kpis.map((kpi) => (
            <div key={kpi.metric} className="vn-kpi-cell">
              <span className="vn-kpi-cell__metric">{kpi.metric}</span>
              <span className="vn-kpi-cell__label">{kpi.label}</span>
            </div>
          ))}
        </div>
      </MotionConfig>
    );
  }

  const current = steps[activeStep];

  return (
    <MotionConfig reducedMotion="user">
      <aside className="vn-dossier" aria-label={h.dossierTitle}>
        <div className="vn-dossier__head">
          <div className="vn-dossier__title-group">
            <p className="vn-dossier__title">{h.dossierTitle}</p>
          </div>
          <button
            type="button"
            className="vn-dossier__pause"
            onClick={() => setIsPaused((prev) => !prev)}
          >
            <span aria-hidden="true">{isPaused ? '▶' : '❚❚'}</span>
            <span>{isPaused ? h.dossierResume : h.dossierPause}</span>
          </button>
        </div>

        <div className="vn-dossier__tabs" role="tablist" aria-label={h.dossierTitle}>
          {steps.map((step, index) => {
            const isSelected = activeStep === index;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`vn-dossier__tab ${isSelected ? 'is-selected' : ''}`}
                onClick={() => {
                  setActiveStep(index as 0 | 1 | 2);
                  setIsPaused(true);
                }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="dossier-step-pill"
                    className="vn-dossier__tab-bg"
                    transition={prefersReduced ? { duration: 0 } : SPRING_SNAPPY}
                    aria-hidden="true"
                  />
                )}
                <span className="vn-dossier__tab-text">{step.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${lang}-${current.id}`}
            role="tabpanel"
            className="vn-dossier__panel"
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="vn-dossier__meta">{current.meta}</span>
            <p className="vn-dossier__detail">{current.detail}</p>
          </motion.div>
        </AnimatePresence>
      </aside>
    </MotionConfig>
  );
}
