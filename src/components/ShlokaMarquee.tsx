const MANTRAS = [
  '॥ शुभं करोति कल्याणम् आरोग्यं धनसम्पदः ॥',
  '॥ ॐ नमः शिवाय ॥',
  '॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥',
  '॥ हरे कृष्ण हरे राम ॥',
  '॥ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ॥',
  '॥ जय श्री राम ॥',
] as const;

export function ShlokaMarquee() {
  const items = [...MANTRAS, ...MANTRAS];

  return (
    <div
      aria-label="Sacred Sanskrit Mantras"
      className="relative overflow-hidden bg-gradient-to-r from-[#1D0902] via-[#311104] to-[#1D0902] border-y border-[#FFD166]/35 py-3.5 select-none"
    >
      <div className="animate-shloka-marquee">
        {items.map((mantra, idx) => (
          <div key={`${mantra}-${idx}`} className="inline-flex items-center gap-6 px-4 whitespace-nowrap">
            <span className="font-serif text-xs sm:text-sm font-semibold tracking-wide text-[#FFD166]">
              {mantra}
            </span>
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] shadow-[0_0_8px_#FF6B00]" />
          </div>
        ))}
      </div>
    </div>
  );
}
