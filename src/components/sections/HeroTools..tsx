const steel = (id: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#deded9" />
    <stop offset=".45" stopColor="#8a8a87" />
    <stop offset=".55" stopColor="#c5c5c1" />
    <stop offset="1" stopColor="#4a4a48" />
  </linearGradient>
);

/** Máquina de acabamento, lâmina voltada para a direita. */
export function Trimmer() {
  return (
    <svg viewBox="0 0 320 100" className="w-full" aria-hidden="true">
      <defs>{steel("trimmer-steel")}</defs>
      <path d="M8 36Q10 22 30 21L150 16Q190 24 232 20L262 27V73L232 80Q190 76 150 84L30 79Q10 78 8 64Z" fill="#1c1c1c" stroke="url(#trimmer-steel)" strokeWidth="2.5" />
      <path d="M24 31L150 26Q192 33 236 29" fill="none" stroke="#deded9" strokeOpacity=".55" strokeWidth="1.5" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${52 + i * 7} 37l-5 27`} stroke="#4a4a48" strokeWidth="2.5" />
      ))}
      <rect x="156" y="41" width="40" height="18" rx="9" fill="url(#trimmer-steel)" />
      <path d="M262 24h24l6 6v40l-6 6h-24z" fill="url(#trimmer-steel)" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M292 ${30 + i * 3.1}h20l3 1-3 1h-20z`} fill="#deded9" />
      ))}
      <circle cx="274" cy="38" r="3" fill="#141414" />
      <circle cx="274" cy="62" r="3" fill="#141414" />
    </svg>
  );
}

/** Navalha aberta, fio voltado para a esquerda. */
export function Razor() {
  return (
    <svg viewBox="0 0 320 110" className="w-full" aria-hidden="true">
      <defs>{steel("razor-steel")}</defs>
      {/* cabo */}
      <path d="M168 52Q232 52 304 82Q318 93 306 100Q292 106 270 95Q214 66 164 68Z" fill="#141414" stroke="#8a8a87" strokeWidth="2" />
      <path d="M190 60Q240 65 296 91" fill="none" stroke="#c5c5c1" strokeOpacity=".4" />
      {/* lâmina */}
      <path d="M8 24Q70 14 142 30L150 42L192 55Q206 52 214 40Q218 56 196 66L140 62Q70 78 14 62Q2 44 8 24Z" fill="url(#razor-steel)" />
      <path d="M12 56Q72 70 140 55" fill="none" stroke="#ffffff" strokeOpacity=".8" strokeWidth="1.5" />
      <path d="M18 28Q75 22 136 35" fill="none" stroke="#1c1c1c" strokeWidth="2" />
      <circle cx="178" cy="60" r="5" fill="#deded9" stroke="#4a4a48" strokeWidth="2" />
    </svg>
  );
}