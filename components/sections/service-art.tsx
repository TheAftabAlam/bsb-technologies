import type { Service } from "@/data/services";

/** Line illustrations for the four wide service cards. */
export function ServiceArt({ name }: { name: Service["icon"] }) {
  const common = {
    viewBox: "0 0 260 170",
    className: "h-auto w-full",
    fill: "none",
    "aria-hidden": true,
  } as const;
  const line = "rgb(150 174 255 / 0.38)";

  if (name === "website")
    return (
      <svg {...common}>
        <rect x="8" y="10" width="244" height="150" rx="12" fill="#0b1329" stroke={line} />
        <path d="M8 34h244" stroke={line} />
        <rect x="22" y="18" width="110" height="9" rx="4.500" fill="#fff" opacity=".12" />
        <rect x="22" y="50" width="112" height="12" rx="3" fill="#ebf0ff" />
        <rect x="22" y="68" width="82" height="12" rx="3" fill="#7ea6ff" />
        <rect x="22" y="92" width="104" height="5" rx="2.500" fill="#a6b3d3" opacity=".5" />
        <rect x="22" y="103" width="88" height="5" rx="2.500" fill="#a6b3d3" opacity=".5" />
        <rect x="22" y="124" width="58" height="20" rx="6" fill="#2b63f6" />
        <rect x="152" y="50" width="86" height="94" rx="8" fill="url(#wa)" />
        <path d="M152 124l26-28 20 18 16-14 24 24v12a8 8 0 0 1-8 8h-70a8 8 0 0 1-8-8Z" fill="#0b1329" opacity=".45" />
        <circle cx="214" cy="72" r="9" fill="#fff" opacity=".85" />
        <defs><linearGradient id="wa" x1="152" y1="50" x2="238" y2="144" gradientUnits="userSpaceOnUse"><stop stopColor="#62daf4" /><stop offset="1" stopColor="#8f6bff" /></linearGradient></defs>
      </svg>
    );
  if (name === "ecommerce")
    return (
      <svg {...common}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${8 + i * 84} ${26 - i * 8})`}>
            <rect width="76" height="118" rx="10" fill="#0b1329" stroke={line} />
            <rect x="8" y="8" width="60" height="62" rx="6" fill={["#2b63f6", "#8f6bff", "#1f8ea8"][i]} opacity=".85" />
            {i === 0 && <path d="M26 28l12-6 12 6-5 9v22H31V37Z" fill="#fff" opacity=".9" />}
            {i === 1 && <path d="M27 34h22l5 25H22ZM32 34a6 6 0 0 1 12 0" stroke="#fff" strokeWidth="3" />}
            {i === 2 && <path d="M22 54V38c6 6 13 4 16 0l22 14v5H22Z" fill="#fff" opacity=".9" />}
            <rect x="8" y="80" width="44" height="6" rx="3" fill="#ebf0ff" />
            <text x="8" y="106" fill="#a6b3d3" fontSize="12" fontWeight="600">{["₹899", "₹1,450", "₹2,100"][i]}</text>
          </g>
        ))}
      </svg>
    );
  if (name === "dashboard")
    return (
      <svg {...common}>
        <rect x="8" y="10" width="244" height="150" rx="12" fill="#0b1329" stroke={line} />
        {[42, 74, 106, 138].map((y) => <path key={y} d={`M24 ${y}h212`} stroke={line} opacity=".5" />)}
        <path d="M24 126C52 122 58 96 84 98s34 18 58-4 34-42 94-52v96H24Z" fill="#2b63f6" opacity=".22" />
        <path d="M24 126C52 122 58 96 84 98s34 18 58-4 34-42 94-52" stroke="#7ea6ff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="236" cy="42" r="5.500" fill="#62daf4" stroke="#0b1329" strokeWidth="3" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="8" y="22" width="150" height="126" rx="12" fill="#0b1329" stroke={line} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(22 ${40 + i * 26})`}>
          <rect width={[54, 70, 46, 62][i]} height="7" rx="3.500" fill="#ebf0ff" opacity=".85" />
          <rect x="82" y="-1" width="38" height="9" rx="4.500" fill={i === 2 ? "#ff9aa5" : "#4ade9f"} opacity=".8" />
        </g>
      ))}
      <path d="M150 8h94v142l-9.400-7-9.400 7-9.400-7-9.400 7-9.400-7-9.400 7-9.400-7-9.400 7-9.400-7-9.400 7Z" fill="#ebf0ff" />
      <path d="M164 28h40M164 48h66M164 62h66M164 76h66" stroke="#33426f" strokeWidth="5" strokeLinecap="round" opacity=".75" />
      <path d="M164 94h66" stroke="#33426f" strokeWidth="1.500" strokeDasharray="4 4" />
      <text x="164" y="119" fill="#0f1832" fontSize="18" fontWeight="800">₹1,284</text>
    </svg>
  );
}
