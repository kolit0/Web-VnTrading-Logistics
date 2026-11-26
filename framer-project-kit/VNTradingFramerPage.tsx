import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';

/**
 * Autonomous Framer Code Component mirror for:
 * https://framer.com/projects/Dynamic-Baguette--yIfGevgGYiKwmpuut4KL-cK1rw
 *
 * Paste into Framer -> Assets -> Code -> Create Code File, then drop onto canvas.
 */
export default function VNTradingFramerPage() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [activeStage, setActiveStage] = useState<number>(1);
  const prefersReduced = useReducedMotion();

  const copy = {
    es: {
      eyebrow: '00 // PROCURA INTERNACIONAL · BROKERAGE · LOGÍSTICA',
      title: 'El enlace estratégico que blinda tu continuidad operativa.',
      lead: 'VN Trading and Logistics, LLC conecta fabricantes globales con operaciones industriales mediante corretaje (brokerage), procura de repuestos críticos, materia prima y gestión logística integral.',
      stages: [
        { id: '01', tag: 'ORIGEN GLOBAL', title: 'Fabricantes y Distribuidores Autorizados' },
        { id: '02', tag: 'HUB VN TRADING', title: 'Corretaje, Consolidación y Documentación' },
        { id: '03', tag: 'PLANTA INDUSTRIAL', title: 'Continuidad Operativa sin Interrupciones' },
      ],
    },
    en: {
      eyebrow: '00 // INTERNATIONAL PROCUREMENT · BROKERAGE · LOGISTICS',
      title: 'The strategic link safeguarding your operational continuity.',
      lead: 'VN Trading and Logistics, LLC connects global manufacturers with industrial operations through industrial brokerage, critical spare parts procurement, raw materials sourcing, and end-to-end logistics.',
      stages: [
        { id: '01', tag: 'GLOBAL ORIGIN', title: 'Manufacturers & Authorized Distributors' },
        { id: '02', tag: 'VN TRADING HUB', title: 'Brokerage, Consolidation & Documentation' },
        { id: '03', tag: 'INDUSTRIAL PLANT', title: 'Uninterrupted Operational Continuity' },
      ],
    },
  }[lang];

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          backgroundColor: '#F6F8FB',
          color: '#0B1F42',
          minHeight: '100%',
          padding: 32,
          border: '1px solid #D5DFEC',
          borderRadius: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 600, color: '#154B9C' }}>
            {copy.eyebrow}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            {(['es', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: '1px solid #7C8FA9',
                  backgroundColor: lang === code ? '#154B9C' : '#FFFFFF',
                  color: lang === code ? '#FFFFFF' : '#0B1F42',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={lang}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <h1 style={{ fontSize: 42, lineHeight: 1.08, margin: '0 0 16px', maxWidth: 680 }}>{copy.title}</h1>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: '#334760', maxWidth: 660, marginBottom: 28 }}>
              {copy.lead}
            </p>
          </motion.div>
        </AnimatePresence>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {copy.stages.map((stage, idx) => {
            const isSelected = activeStage === idx;
            return (
              <motion.button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                style={{
                  position: 'relative',
                  textAlign: 'left',
                  padding: 20,
                  borderRadius: 10,
                  border: `1px solid ${isSelected ? '#154B9C' : '#D5DFEC'}`,
                  backgroundColor: '#FFFFFF',
                  cursor: 'pointer',
                }}
              >
                {isSelected && (
                  <motion.div
                    layoutId="framer-mirror-bar"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      backgroundColor: '#289E47',
                    }}
                  />
                )}
                <div style={{ fontFamily: 'monospace', fontSize: 12, color: '#1B7A34', fontWeight: 700 }}>
                  {stage.id} · {stage.tag}
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 8, color: '#0B1F42' }}>{stage.title}</div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}
