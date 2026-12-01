interface EmberMote {
  left: string;
  bottom: string;
  sizePx: number;
  delaySec: number;
  durationSec: number;
}

const EMBER_MOTES: readonly EmberMote[] = [
  { left: '8%', bottom: '12%', sizePx: 5, delaySec: 0.2, durationSec: 6.4 },
  { left: '19%', bottom: '28%', sizePx: 4, delaySec: 1.5, durationSec: 7.2 },
  { left: '31%', bottom: '8%', sizePx: 6, delaySec: 2.8, durationSec: 6.8 },
  { left: '46%', bottom: '18%', sizePx: 4, delaySec: 0.9, durationSec: 7.6 },
  { left: '58%', bottom: '10%', sizePx: 5, delaySec: 3.4, durationSec: 6.2 },
  { left: '72%', bottom: '24%', sizePx: 6, delaySec: 1.9, durationSec: 7.4 },
  { left: '84%', bottom: '14%', sizePx: 4, delaySec: 2.3, durationSec: 6.6 },
  { left: '93%', bottom: '26%', sizePx: 5, delaySec: 0.6, durationSec: 7.0 },
];

/** Deterministic ambient rising golden embers for dark saffron sanctuary backgrounds. */
export function SacredEmbers() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
      {EMBER_MOTES.map((mote, idx) => (
        <span
          key={idx}
          className="animate-ember-rise absolute rounded-full bg-gradient-to-tr from-[#FF6B00] via-[#FFB703] to-[#FFF3D1] shadow-[0_0_12px_rgba(255,183,3,0.75)]"
          style={{
            left: mote.left,
            bottom: mote.bottom,
            width: `${mote.sizePx}px`,
            height: `${mote.sizePx}px`,
            animationDelay: `${mote.delaySec}s`,
            animationDuration: `${mote.durationSec}s`,
          }}
        />
      ))}
    </div>
  );
}
