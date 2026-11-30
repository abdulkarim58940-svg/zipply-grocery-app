import React from 'react';

interface ProductArtworkProps {
  artType: string;
  bg?: string;
  accent?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  artType,
  bg = '#F4F6FB',
  accent = '#0C831F',
  label,
  size = 'md',
}) => {
  const px = size === 'sm' ? 44 : size === 'lg' ? 180 : 108;

  const renderIllustration = () => {
    switch (artType) {
      case 'milk':
        return (
          <g>
            <rect x="33" y="24" width="34" height="58" rx="5" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
            <polygon points="33,24 50,12 67,24" fill={accent} opacity="0.9" />
            <rect x="44" y="15" width="12" height="5" rx="2" fill="#FFFFFF" />
            <rect x="37" y="40" width="26" height="22" rx="3" fill={accent} opacity="0.16" />
            <circle cx="50" cy="49" r="7" fill={accent} />
            <path d="M50 44 C47 48 47 52 50 53 C53 52 53 48 50 44 Z" fill="#FFFFFF" />
            {label && (
              <text x="50" y="74" textAnchor="middle" fontSize="8" fontWeight="800" fill={accent}>
                {label}
              </text>
            )}
          </g>
        );
      case 'bread':
        return (
          <g>
            <path
              d="M24 44 C20 30 34 20 50 20 C66 20 80 30 76 44 L74 74 C74 78 70 80 66 80 L34 80 C30 80 26 78 26 74 Z"
              fill="#D97706"
            />
            <path
              d="M29 45 C26 34 37 26 50 26 C63 26 74 34 71 45 L69 72 C69 74 67 76 64 76 L36 76 C33 76 31 74 31 72 Z"
              fill="#FDE68A"
            />
            <circle cx="42" cy="44" r="2" fill="#B45309" opacity="0.45" />
            <circle cx="57" cy="52" r="2.2" fill="#B45309" opacity="0.45" />
            <circle cx="47" cy="61" r="1.8" fill="#B45309" opacity="0.45" />
            <rect x="31" y="65" width="38" height="10" rx="3" fill={accent} />
            {label && (
              <text x="50" y="73" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'eggs':
        return (
          <g>
            <rect x="18" y="48" width="64" height="28" rx="7" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2" />
            <ellipse cx="33" cy="45" rx="9" ry="13" fill="#FFFDF7" stroke="#D1D5DB" strokeWidth="2" />
            <ellipse cx="50" cy="42" rx="9.5" ry="14" fill="#FFFBEB" stroke="#D1D5DB" strokeWidth="2" />
            <ellipse cx="67" cy="45" rx="9" ry="13" fill="#FFFDF7" stroke="#D1D5DB" strokeWidth="2" />
            <circle cx="50" cy="40" r="3" fill="#F59E0B" opacity="0.35" />
            <rect x="26" y="59" width="48" height="11" rx="3" fill={accent} />
            {label && (
              <text x="50" y="67" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'paneer':
      case 'curd':
      case 'butter':
      case 'cheese':
        return (
          <g>
            <rect x="22" y="28" width="56" height="46" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
            <rect x="22" y="28" width="56" height="14" rx="8" fill={accent} />
            <rect x="30" y="48" width="18" height="14" rx="2" fill="#FEF3C7" stroke={accent} strokeWidth="1.5" />
            <rect x="52" y="48" width="18" height="14" rx="2" fill="#FDE68A" stroke={accent} strokeWidth="1.5" />
            {label && (
              <text x="50" y="38" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'tomato':
      case 'veggies':
        return (
          <g>
            <circle cx="50" cy="54" r="24" fill="#EF4444" />
            <circle cx="42" cy="46" r="6" fill="#FCA5A5" opacity="0.55" />
            <path d="M50 30 C44 22 36 25 38 30 C43 29 47 31 50 32 C53 31 57 29 62 30 C64 25 56 22 50 30 Z" fill="#15803D" />
            <rect x="48" y="21" width="4" height="9" rx="2" fill="#166534" />
          </g>
        );
      case 'onion':
        return (
          <g>
            <path d="M50 20 C52 28 72 38 72 56 C72 70 62 79 50 79 C38 79 28 70 28 56 C28 38 48 28 50 20 Z" fill="#9D174D" />
            <path d="M50 24 C51 32 63 40 63 56 C63 67 57 74 50 74 C43 74 37 67 37 56 C37 40 49 32 50 24 Z" fill="#BE185D" />
            <path d="M47 18 L53 18 L51 24 L49 24 Z" fill="#86EFAC" />
          </g>
        );
      case 'potato':
        return (
          <g>
            <ellipse cx="47" cy="54" rx="25" ry="18" transform="rotate(-12 47 54)" fill="#D97706" />
            <ellipse cx="47" cy="54" rx="22" ry="15" transform="rotate(-12 47 54)" fill="#FBBF24" opacity="0.6" />
            <circle cx="38" cy="50" r="2" fill="#92400E" />
            <circle cx="56" cy="57" r="1.8" fill="#92400E" />
            <circle cx="49" cy="46" r="1.5" fill="#92400E" />
          </g>
        );
      case 'banana':
        return (
          <g>
            <path d="M24 62 C38 76 68 68 76 34 C72 28 67 27 65 32 C60 54 41 62 27 56 C23 55 21 59 24 62 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <path d="M30 50 C42 62 66 56 72 30" stroke="#FEF08A" strokeWidth="3" fill="none" strokeLinecap="round" />
            <rect x="70" y="25" width="6" height="8" rx="2" transform="rotate(20 70 25)" fill="#78350F" />
          </g>
        );
      case 'apple':
        return (
          <g>
            <path d="M50 32 C38 26 24 35 26 54 C28 70 38 79 47 77 C49 76 51 76 53 77 C62 79 72 70 74 54 C76 35 62 26 50 32 Z" fill="#E11D48" />
            <ellipse cx="38" cy="46" rx="5" ry="9" transform="rotate(-15 38 46)" fill="#FDA4AF" opacity="0.55" />
            <rect x="48" y="19" width="4" height="12" rx="2" fill="#78350F" />
            <path d="M52 24 C60 18 68 22 64 29 C58 31 53 28 52 24 Z" fill="#16A34A" />
          </g>
        );
      case 'coriander':
      case 'paan':
      case 'organic':
        return (
          <g>
            <circle cx="42" cy="46" r="13" fill="#16A34A" />
            <circle cx="58" cy="44" r="14" fill="#22C55E" />
            <circle cx="50" cy="57" r="13" fill="#15803D" />
            <path d="M50 56 L50 82" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
            <path d="M50 62 L38 52 M50 58 L62 49" stroke="#BBF7D0" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'cola':
      case 'soda':
      case 'energy':
        return (
          <g>
            <rect x="34" y="20" width="32" height="60" rx="7" fill={accent} />
            <rect x="34" y="18" width="32" height="6" rx="3" fill="#E5E7EB" />
            <rect x="34" y="75" width="32" height="6" rx="3" fill="#D1D5DB" />
            <rect x="39" y="27" width="5" height="44" rx="2" fill="#FFFFFF" opacity="0.25" />
            <rect x="34" y="41" width="32" height="18" fill="#FFFFFF" opacity="0.92" />
            {label && (
              <text x="50" y="53" textAnchor="middle" fontSize="8" fontWeight="900" fill={accent}>
                {label}
              </text>
            )}
          </g>
        );
      case 'juice':
      case 'electrolyte':
        return (
          <g>
            <rect x="32" y="26" width="36" height="54" rx="6" fill={accent} />
            <rect x="36" y="34" width="28" height="36" rx="4" fill="#FFFFFF" />
            <circle cx="50" cy="47" r="9" fill="#F59E0B" />
            <path d="M56 16 L60 26" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" />
            {label && (
              <text x="50" y="65" textAnchor="middle" fontSize="7" fontWeight="800" fill={accent}>
                {label}
              </text>
            )}
          </g>
        );
      case 'chips':
      case 'namkeen':
      case 'nachos':
        return (
          <g>
            <path d="M27 22 L73 22 L69 78 L31 78 Z" fill={accent} stroke="#1F2937" strokeWidth="1.8" />
            <rect x="25" y="18" width="50" height="6" rx="2" fill={accent} />
            <rect x="29" y="75" width="42" height="6" rx="2" fill={accent} />
            <circle cx="50" cy="48" r="15" fill="#FDE047" />
            <path d="M42 46 Q50 38 58 46 Q50 56 42 46 Z" fill="#F59E0B" />
            {label && (
              <text x="50" y="69" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'noodles':
      case 'oats':
      case 'batter':
        return (
          <g>
            <rect x="24" y="24" width="52" height="54" rx="7" fill="#FACC15" stroke={accent} strokeWidth="2.5" />
            <rect x="29" y="30" width="42" height="16" rx="4" fill={accent} />
            <path d="M34 57 Q42 51 50 57 T66 57" stroke="#B45309" strokeWidth="2.8" fill="none" />
            <path d="M34 65 Q42 59 50 65 T66 65" stroke="#B45309" strokeWidth="2.8" fill="none" />
            {label && (
              <text x="50" y="41" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'chocolate':
        return (
          <g>
            <rect x="28" y="20" width="44" height="60" rx="5" fill="#4C1D95" />
            <rect x="33" y="25" width="34" height="22" rx="3" fill="#78350F" />
            <line x1="44" y1="25" x2="44" y2="47" stroke="#451A03" strokeWidth="2" />
            <line x1="56" y1="25" x2="56" y2="47" stroke="#451A03" strokeWidth="2" />
            <line x1="33" y1="36" x2="67" y2="36" stroke="#451A03" strokeWidth="2" />
            <rect x="28" y="45" width="44" height="35" rx="4" fill={accent} />
            {label && (
              <text x="50" y="66" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#FDE68A">
                {label}
              </text>
            )}
          </g>
        );
      case 'icecream':
      case 'sweet':
        return (
          <g>
            <path d="M26 45 L74 45 L67 78 C66 81 62 82 58 82 L42 82 C38 82 34 81 33 78 Z" fill={accent} />
            <rect x="23" y="38" width="54" height="9" rx="4" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
            <circle cx="42" cy="33" r="10" fill="#78350F" />
            <circle cx="58" cy="33" r="10" fill="#FDE68A" />
            <circle cx="50" cy="26" r="10" fill="#F9A8D4" />
            {label && (
              <text x="50" y="66" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'biscuit':
      case 'cake':
        return (
          <g>
            <rect x="20" y="30" width="60" height="42" rx="8" fill={accent} />
            <circle cx="42" cy="48" r="12" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
            <circle cx="58" cy="52" r="12" fill="#78350F" stroke="#FDE68A" strokeWidth="1.5" />
            <circle cx="55" cy="48" r="1.5" fill="#FFFFFF" />
            <circle cx="61" cy="54" r="1.5" fill="#FFFFFF" />
            {label && (
              <text x="50" y="70" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'coffee':
      case 'tea':
      case 'healthdrink':
        return (
          <g>
            <rect x="30" y="28" width="40" height="50" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
            <rect x="33" y="20" width="34" height="9" rx="3" fill="#1F2937" />
            <rect x="34" y="40" width="32" height="24" rx="4" fill={accent} />
            <circle cx="50" cy="50" r="6" fill="#FDE68A" opacity="0.9" />
            {label && (
              <text x="50" y="73" textAnchor="middle" fontSize="7" fontWeight="800" fill={accent}>
                {label}
              </text>
            )}
          </g>
        );
      case 'atta':
      case 'rice':
      case 'dal':
        return (
          <g>
            <path d="M26 24 L74 24 L78 78 L22 78 Z" fill="#FFFBEB" stroke={accent} strokeWidth="2.5" />
            <rect x="28" y="34" width="44" height="22" rx="4" fill={accent} />
            <circle cx="50" cy="65" r="7" fill="#FDE68A" stroke={accent} strokeWidth="1.5" />
            {label && (
              <text x="50" y="48" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
      case 'oil':
      case 'spice':
      case 'ketchup':
      case 'honey':
        return (
          <g>
            <rect x="34" y="30" width="32" height="50" rx="8" fill={accent} />
            <rect x="43" y="18" width="14" height="12" rx="3" fill="#1F2937" />
            <rect x="38" y="42" width="24" height="24" rx="4" fill="#FFFFFF" />
            <circle cx="50" cy="52" r="5" fill="#F59E0B" />
            {label && (
              <text x="50" y="63" textAnchor="middle" fontSize="6" fontWeight="900" fill={accent}>
                {label}
              </text>
            )}
          </g>
        );
      case 'meat':
      case 'fish':
        return (
          <g>
            <rect x="20" y="28" width="60" height="46" rx="10" fill="#1F2937" />
            <rect x="25" y="33" width="50" height="36" rx="7" fill="#FFE4E6" />
            <ellipse cx="50" cy="50" rx="16" ry="10" fill="#E11D48" />
            <circle cx="44" cy="49" r="3" fill="#FDA4AF" />
            {label && (
              <text x="50" y="67" textAnchor="middle" fontSize="7" fontWeight="800" fill="#9F1239">
                {label}
              </text>
            )}
          </g>
        );
      case 'almonds':
      case 'mint':
      case 'diaper':
      case 'babyfood':
      case 'pharma':
      case 'detergent':
      case 'cleaner':
      case 'battery':
      case 'stationery':
      case 'shampoo':
      case 'toothpaste':
      case 'pet':
      case 'catfood':
      default:
        return (
          <g>
            <rect x="26" y="22" width="48" height="56" rx="9" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
            <rect x="26" y="22" width="48" height="18" rx="8" fill={accent} />
            <circle cx="50" cy="56" r="11" fill={accent} opacity="0.18" />
            {artType === 'pharma' ? (
              <path d="M47 50 H53 V54 H57 V58 H53 V62 H47 V58 H43 V54 H47 Z" fill={accent} />
            ) : artType === 'battery' ? (
              <rect x="44" y="48" width="12" height="16" rx="2" fill={accent} />
            ) : (
              <circle cx="50" cy="56" r="6" fill={accent} />
            )}
            {label && (
              <text x="50" y="34" textAnchor="middle" fontSize="7" fontWeight="900" fill="#FFFFFF">
                {label}
              </text>
            )}
          </g>
        );
    }
  };

  return (
    <div
      className="product-artwork"
      style={{
        width: size === 'sm' ? `${px}px` : '100%',
        height: `${px}px`,
        background: bg,
        borderRadius: size === 'sm' ? '10px' : '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <svg viewBox="0 0 100 100" width={px * 0.85} height={px * 0.85} aria-hidden="true">
        {renderIllustration()}
      </svg>
    </div>
  );
};
