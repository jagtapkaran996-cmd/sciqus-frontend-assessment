/**
 * Sciqus Innovation Hub — Mobile Design Tokens
 * Extracted 1:1 from the web portal's `src/index.css` (@theme) and Tailwind palette.
 */

export const COLORS = {
  // Sciqus Brand Plum / Purple Palette (from src/index.css)
  sciqus: {
    50: '#fbf5fd',
    100: '#f4e6f9',
    200: '#e9ccf3',
    300: '#d8a3ea',
    400: '#be6ddc',
    500: '#9f42c4',
    600: '#7f28a3',
    700: '#5b1d6e',
    800: '#4c1a5c',
    900: '#3d1649',
    950: '#260830',
  },

  // Supporting Violet & Sky Accents (from Header, SidebarNav, & SVGs)
  violet: {
    50: '#f5f3ff',
    500: '#8b5cf6',
    600: '#7c3aed',
  },
  sky: {
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
  },
  emerald: {
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
  },

  // Slate Neutral Scale (matching Tailwind CSS slate tokens in web components)
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },

  white: '#ffffff',
  black: '#000000',
  backdrop: 'rgba(2, 6, 23, 0.52)',
  overlayDark: 'rgba(2, 6, 23, 0.72)',
};

export const GRADIENTS = {
  brandBadge: [COLORS.sciqus[700], COLORS.violet[600]],
  standardsCard: [COLORS.sciqus[950], COLORS.sciqus[800], '#2e1065'],
  softBanner: [COLORS.sciqus[50], COLORS.white, COLORS.violet[50]],
  primaryAction: [COLORS.sciqus[700], COLORS.sciqus[600]],
};

export const TYPOGRAPHY = {
  fontFamily: {
    sansRegular: 'Inter_400Regular',
    sansMedium: 'Inter_500Medium',
    sansSemiBold: 'Inter_600SemiBold',
    sansBold: 'Inter_700Bold',
    displaySemiBold: 'PlusJakartaSans_600SemiBold',
    displayBold: 'PlusJakartaSans_700Bold',
    displayExtraBold: 'PlusJakartaSans_800ExtraBold',
  },
  size: {
    xs: 11,
    sm: 12,
    md: 14,
    base: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const RADII = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

export const SHADOWS = {
  card: {
    shadowColor: COLORS.slate[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  elevated: {
    shadowColor: COLORS.sciqus[950],
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 6,
  },
};

/**
 * Helper returning loaded custom font family or clean platform fallback
 * so typography never flashes blank or fails if fonts are still loading.
 */
export function resolveFont(fontsLoaded, tokenKey) {
  if (fontsLoaded && TYPOGRAPHY.fontFamily[tokenKey]) {
    return TYPOGRAPHY.fontFamily[tokenKey];
  }
  return undefined;
}
