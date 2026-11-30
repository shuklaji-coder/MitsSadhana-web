const MANTRAS = [
  '॥ ॐ नमः शिवाय ॥',
  '॥ ॐ नमो भगवते वासुदेवाय ॥',
  '॥ ॐ गं गणपतये नमः ॥',
  '॥ शुभं करोति कल्याणम् आरोग्यं धनसम्पदः ॥',
  '॥ ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यम् ॥',
  '॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
] as const;

export function ShlokaMarquee() {
  const items = [...MANTRAS, ...MANTRAS];

  return (
    <div
      aria-label="Sacred Sanskrit Om Mantras"
      className="relative overflow-hidden bg-gradient-to-r from-[#1D0902] via-[#311104] to-[#1D0902] border-y border-[#FFD166]/35 py-3.5 select-none"
    >
      <div className="animate-shloka-marquee">
        {items.map((mantra, idx) => (
          <div key={`${mantra}-${idx}`} className="inline-flex items-center gap-6 px-4 whitespace-nowrap">
            <span className="font-serif text-xs sm:text-sm font-semibold tracking-wide text-[#FFD166]">
              {mantra}
            </span>
            <span
              aria-hidden="true"
              className="font-serif text-sm font-bold text-[#FF8C1A] drop-shadow-[0_0_8px_#FF6B00]"
            >
              ॐ
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
