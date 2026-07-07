/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface ProductVisualProps {
  id: string;
  variantId?: string;
  className?: string;
  isMini?: boolean;
}

export default function ProductVisual({ id, variantId, className = '', isMini = false }: ProductVisualProps) {
  // Let's resolve the variant color code or default color representation
  const getColorHex = () => {
    if (variantId === 'black') return '#1E293B'; // dark slate
    if (variantId === 'grey') return '#64748B'; // medium gray
    return '#E2E8F0'; // clean off-white / light silver
  };

  const bodyColor = getColorHex();
  const highlightColor = variantId === 'black' ? '#334155' : '#FFFFFF';

  if (isMini) {
    const svgClass = "w-4 h-4";
    return (
      <div className={`inline-flex items-center justify-center w-5 h-5  overflow-hidden shrink-0 ${className}`}>
        {id === 'wyze-cam-v4' && (
          <svg viewBox="0 0 100 100" className={svgClass}>
            {/* Camera Stand */}
            <path d="M50,70 L50,85 M35,85 L65,85" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
            {/* Camera Head cube with rounded corners */}
            <rect x="25" y="15" width="50" height="55" rx="14" fill={bodyColor} stroke="#475569" strokeWidth="4" />
            <rect x="28" y="18" width="44" height="49" rx="11" fill="none" stroke={highlightColor} strokeWidth="1" opacity="0.6" />
            {/* Glass Face Plate */}
            <circle cx="50" cy="38" r="18" fill="#0F172A" />
            {/* Inner Lens */}
            <circle cx="50" cy="38" r="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="48" cy="36" r="3" fill="#FFFFFF" opacity="0.8" />
            {/* Status LED */}
            <circle cx="50" cy="24" r="2.5" fill="#10B981" />
          </svg>
        )}

        {id === 'wyze-cam-pan-v3' && (
          <svg viewBox="0 0 100 100" className={svgClass}>
            {/* Pan base block */}
            <rect x="30" y="62" width="40" height="23" rx="4" fill="#64748B" stroke="#334155" strokeWidth="3" />
            {/* Connecting neck */}
            <circle cx="50" cy="58" r="7" fill="#475569" />
            {/* Rotating top head */}
            <rect x="28" y="15" width="44" height="40" rx="12" fill={bodyColor} stroke="#334155" strokeWidth="3" />
            {/* Camera Lens face */}
            <rect x="37" y="21" width="26" height="28" rx="8" fill="#0F172A" />
            <circle cx="50" cy="31" r="7" fill="#1E293B" stroke="#06B6D4" strokeWidth="2" />
            <circle cx="48" cy="29" r="2" fill="#FFFFFF" />
            {/* Status LED */}
            <circle cx="50" cy="43" r="2" fill="#10B981" />
          </svg>
        )}

        {id === 'wyze-cam-floodlight-v2' && (
          <svg viewBox="0 0 100 100" className={svgClass}>
            {/* Left Floodlight */}
            <path d="M15,20 L35,35 L28,48 L10,30 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="22" cy="33" rx="9" ry="5" transform="rotate(-30 22 33)" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
            {/* Right Floodlight */}
            <path d="M85,20 L65,35 L72,48 L90,30 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="78" cy="33" rx="9" ry="5" transform="rotate(30 78 33)" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
            {/* Center Mounting Base */}
            <circle cx="50" cy="50" r="16" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
            {/* Camera hanging below */}
            <rect x="38" y="54" width="24" height="26" rx="6" fill={bodyColor} stroke="#334155" strokeWidth="2" />
            <circle cx="50" cy="65" r="5" fill="#0F172A" />
            <circle cx="50" cy="65" r="2" fill="#0284C7" />
          </svg>
        )}

        {id === 'wyze-duo-cam-doorbell' && (
          <svg viewBox="0 0 100 100" className={svgClass}>
            {/* Slim high-end doorbell frame */}
            <rect x="32" y="10" width="36" height="80" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            {/* Top Main Camera Glass */}
            <circle cx="50" cy="28" r="12" fill="#0F172A" stroke="#475569" strokeWidth="2" />
            <circle cx="50" cy="28" r="5" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Bottom auxiliary package camera */}
            <rect x="44" y="46" width="12" height="10" rx="2" fill="#0F172A" />
            <circle cx="50" cy="51" r="2" fill="#38BDF8" />
            {/* Glowing doorbell button */}
            <circle cx="50" cy="74" r="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="50" cy="74" r="4" fill="#38BDF8" />
          </svg>
        )}

        {id === 'wyze-battery-cam-pro' && (
          <svg viewBox="0 0 100 100" className={svgClass}>
            {/* Sturdy heavy mounting shoe */}
            <path d="M50,68 L50,82 M38,82 L62,82" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
            {/* Bullet body shape */}
            <rect x="26" y="20" width="48" height="48" rx="16" fill={bodyColor} stroke="#334155" strokeWidth="3" />
            {/* Dark glass face */}
            <rect x="32" y="25" width="36" height="38" rx="10" fill="#0F172A" />
            {/* Premium lens with blue cyan rings */}
            <circle cx="50" cy="40" r="10" fill="#1E293B" stroke="#06B6D4" strokeWidth="2" />
            <circle cx="50" cy="40" r="4" fill="#0891B2" />
            <circle cx="48" cy="38" r="1.5" fill="#FFFFFF" />
            {/* Spotlight mini indicator */}
            <rect x="44" y="56" width="12" height="4" rx="1" fill="#FEF08A" />
          </svg>
        )}
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center bg-transparent rounded-xl overflow-hidden aspect-video transition-all duration-300 group-hover:scale-102 ${className}`}>

      <div className="relative z-10 w-full h-full flex items-center justify-center p-3">
        {id === 'wyze-cam-v4' && (
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-md">
            {/* Camera Stand */}
            <path d="M50,70 L50,85 M35,85 L65,85" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
            {/* Camera Head cube with rounded corners */}
            <rect x="25" y="15" width="50" height="55" rx="14" fill={bodyColor} stroke="#475569" strokeWidth="4" />
            <rect x="28" y="18" width="44" height="49" rx="11" fill="none" stroke={highlightColor} strokeWidth="1" opacity="0.6" />
            {/* Glass Face Plate */}
            <circle cx="50" cy="38" r="18" fill="#0F172A" />
            {/* Inner Lens */}
            <circle cx="50" cy="38" r="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="48" cy="36" r="3" fill="#FFFFFF" opacity="0.8" />
            {/* Status LED */}
            <circle cx="50" cy="24" r="2.5" fill="#10B981" className="animate-pulse" />
          </svg>
        )}

        {id === 'wyze-cam-pan-v3' && (
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-md">
            {/* Pan base block */}
            <rect x="30" y="62" width="40" height="23" rx="4" fill="#64748B" stroke="#334155" strokeWidth="3" />
            {/* Connecting neck */}
            <circle cx="50" cy="58" r="7" fill="#475569" />
            {/* Rotating top head */}
            <rect x="28" y="15" width="44" height="40" rx="12" fill={bodyColor} stroke="#334155" strokeWidth="3" />
            {/* Camera Lens face */}
            <rect x="37" y="21" width="26" height="28" rx="8" fill="#0F172A" />
            <circle cx="50" cy="31" r="7" fill="#1E293B" stroke="#06B6D4" strokeWidth="2" />
            <circle cx="48" cy="29" r="2" fill="#FFFFFF" />
            {/* Status LED */}
            <circle cx="50" cy="43" r="2" fill="#10B981" />
          </svg>
        )}

        {id === 'wyze-cam-floodlight-v2' && (
          <svg viewBox="0 0 100 100" className="w-18 h-18 drop-shadow-md">
            {/* Left Floodlight */}
            <path d="M15,20 L35,35 L28,48 L10,30 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="22" cy="33" rx="9" ry="5" transform="rotate(-30 22 33)" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
            {/* Right Floodlight */}
            <path d="M85,20 L65,35 L72,48 L90,30 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="78" cy="33" rx="9" ry="5" transform="rotate(30 78 33)" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
            {/* Center Mounting Base */}
            <circle cx="50" cy="50" r="16" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
            {/* Camera hanging below */}
            <rect x="38" y="54" width="24" height="26" rx="6" fill={bodyColor} stroke="#334155" strokeWidth="2" />
            <circle cx="50" cy="65" r="5" fill="#0F172A" />
            <circle cx="50" cy="65" r="2" fill="#0284C7" />
          </svg>
        )}

        {id === 'wyze-duo-cam-doorbell' && (
          <svg viewBox="0 0 100 100" className="w-14 h-16 drop-shadow-md">
            {/* Slim high-end doorbell frame */}
            <rect x="32" y="10" width="36" height="80" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            {/* Top Main Camera Glass */}
            <circle cx="50" cy="28" r="12" fill="#0F172A" stroke="#475569" strokeWidth="2" />
            <circle cx="50" cy="28" r="5" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Bottom auxiliary package camera */}
            <rect x="44" y="46" width="12" height="10" rx="2" fill="#0F172A" />
            <circle cx="50" cy="51" r="2" fill="#38BDF8" />
            {/* Glowing doorbell button */}
            <circle cx="50" cy="74" r="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" className="animate-pulse" />
            <circle cx="50" cy="74" r="4" fill="#38BDF8" />
          </svg>
        )}

        {id === 'wyze-battery-cam-pro' && (
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-md">
            {/* Sturdy heavy mounting shoe */}
            <path d="M50,68 L50,82 M38,82 L62,82" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
            {/* Bullet body shape */}
            <rect x="26" y="20" width="48" height="48" rx="16" fill={bodyColor} stroke="#334155" strokeWidth="3" />
            {/* Dark glass face */}
            <rect x="32" y="25" width="36" height="38" rx="10" fill="#0F172A" />
            {/* Premium lens with blue cyan rings */}
            <circle cx="50" cy="40" r="10" fill="#1E293B" stroke="#06B6D4" strokeWidth="2" />
            <circle cx="50" cy="40" r="4" fill="#0891B2" />
            <circle cx="48" cy="38" r="1.5" fill="#FFFFFF" />
            {/* Spotlight mini indicator */}
            <rect x="44" y="56" width="12" height="4" rx="1" fill="#FEF08A" />
          </svg>
        )}

        {id === 'cam-unlimited' && (
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-md">
            {/* Glowing Golden Aura shield */}
            <path d="M50,15 L80,24 L80,50 C80,68 67,82 50,88 C33,82 20,68 20,50 L20,24 Z" fill="none" stroke="#F59E0B" strokeWidth="4" className="animate-pulse" opacity="0.3" />
            {/* Standard Shield */}
            <path d="M50,18 L76,26 L76,50 C76,66 65,79 50,84 C35,79 24,66 24,50 L24,26 Z" fill="url(#indigoGrad)" stroke="#4F46E5" strokeWidth="3" />
            {/* Inner golden shield highlight */}
            <path d="M50,26 L66,31 L66,50 C66,61 59,71 50,75 C41,71 34,61 34,50 L34,31 Z" fill="none" stroke="#FBBF24" strokeWidth="2" strokeDasharray="4 2" />
            {/* Eye of protection / Infinity logo */}
            <circle cx="42" cy="50" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="58" cy="50" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="50" cy="50" r="3" fill="#FBBF24" />

            <defs>
              <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {id === 'cam-plus' && (
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-md">
            {/* Basic Shield */}
            <path d="M50,18 L76,26 L76,50 C76,66 65,79 50,84 C35,79 24,66 24,50 L24,26 Z" fill="url(#blueGrad)" stroke="#2563EB" strokeWidth="3" />
            {/* Checkmark inside */}
            <path d="M38,50 L46,58 L62,40" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

            <defs>
              <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {id === 'wyze-sense-motion-sensor' && (
          <svg viewBox="0 0 100 100" className="w-14 h-14 drop-shadow-sm">
            {/* Tiny sleek white square */}
            <rect x="25" y="25" width="50" height="50" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
            {/* Inner soft circular PIR fresnel dome */}
            <circle cx="50" cy="50" r="16" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* Detection pattern */}
            <path d="M42,50 Q50,42 58,50" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="50" cy="50" r="1" fill="#38BDF8" />
          </svg>
        )}

        {id === 'wyze-sense-entry-sensor' && (
          <svg viewBox="0 0 100 100" className="w-14 h-14 drop-shadow-sm">
            {/* Main Sensor block */}
            <rect x="22" y="20" width="30" height="60" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
            <circle cx="37" cy="30" r="2" fill="#E2E8F0" />
            {/* Secondary Magnet block */}
            <rect x="58" y="25" width="16" height="50" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
            {/* Magnetic connection line decoration */}
            <line x1="42" y1="50" x2="68" y2="50" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        )}

        {id === 'wyze-sense-hub' && (
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-md">
            {/* Base Hub Device */}
            <rect x="22" y="32" width="56" height="42" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
            {/* Speaker Grille Dots */}
            <circle cx="35" cy="53" r="1.5" fill="#94A3B8" />
            <circle cx="41" cy="53" r="1.5" fill="#94A3B8" />
            <circle cx="47" cy="53" r="1.5" fill="#94A3B8" />
            <circle cx="35" cy="59" r="1.5" fill="#94A3B8" />
            <circle cx="41" cy="59" r="1.5" fill="#94A3B8" />
            <circle cx="47" cy="59" r="1.5" fill="#94A3B8" />
            {/* High Decibel siren icon indicator or logo */}
            <path d="M60,45 A6,6 0 0,1 60,61" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <path d="M64,41 A11,11 0 0,1 64,65" fill="none" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
            {/* Status LED */}
            <circle cx="50" cy="68" r="2" fill="#38BDF8" className="animate-pulse" />
            {/* Rear Antenna */}
            <path d="M28,32 L28,15" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
            <circle cx="28" cy="13" r="3" fill="#475569" />
          </svg>
        )}

        {id === 'wyze-microsd-card-256gb' && (
          <svg viewBox="0 0 100 100" className="w-15 h-15 drop-shadow-sm">
            {/* Classic MicroSD card shape */}
            <path d="M28,24 L60,24 L72,36 L72,76 L28,76 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
            {/* Visual gold lines near the back notch */}
            <rect x="34" y="27" width="3" height="12" fill="#FBBF24" rx="0.5" />
            <rect x="40" y="27" width="3" height="12" fill="#FBBF24" rx="0.5" />
            <rect x="46" y="27" width="3" height="12" fill="#FBBF24" rx="0.5" />
            <rect x="52" y="27" width="3" height="12" fill="#FBBF24" rx="0.5" />
            {/* Label texts */}
            <text x="50" y="55" fill="#E2E8F0" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">WYZE</text>
            <text x="50" y="68" fill="#F8FAFC" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="monospace">256GB</text>
          </svg>
        )}

        {id === 'wyze-outdoor-power-adapter' && (
          <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-sm">
            {/* Coiled cable looping behind */}
            <path d="M30,50 Q40,30 50,50 T70,50" fill="none" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
            {/* Waterproof power block */}
            <rect x="35" y="32" width="30" height="36" rx="6" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
            {/* Power prongs indicator */}
            <rect x="43" y="24" width="4" height="8" fill="#94A3B8" rx="1" />
            <rect x="53" y="24" width="4" height="8" fill="#94A3B8" rx="1" />
            {/* LED charging status dot */}
            <circle cx="50" cy="58" r="2" fill="#10B981" />
          </svg>
        )}
      </div>
    </div>
  );
}
