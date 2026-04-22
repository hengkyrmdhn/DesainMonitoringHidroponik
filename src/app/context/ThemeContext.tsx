import { createContext, useContext, useState, ReactNode } from 'react';

/* ─────────────── Theme Definitions ─────────────── */
export const darkTheme = {
  isDark: true,
  // Page
  pageGradient: 'linear-gradient(135deg, #021a10 0%, #042b1e 35%, #052e22 65%, #071c14 100%)',
  orb1: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)',
  orb2: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
  gridColor: 'rgba(16,185,129,1)',
  // Header
  headerBg: 'linear-gradient(180deg, rgba(2,26,16,0.98) 0%, rgba(4,43,30,0.95) 100%)',
  headerBorder: 'rgba(16,185,129,0.25)',
  headerShadow: '0 4px 30px rgba(16,185,129,0.08)',
  // Cards
  cardBg: 'linear-gradient(145deg, rgba(4,43,30,0.95) 0%, rgba(2,26,16,0.98) 100%)',
  cardBorder: 'rgba(16,185,129,0.2)',
  cardShadow: '0 4px 20px rgba(0,0,0,0.4)',
  cardHoverBorder: 'rgba(16,185,129,0.5)',
  cardHoverShadow: '0 8px 30px rgba(0,0,0,0.5)',
  // Display boxes inside cards
  displayBg: 'rgba(0,0,0,0.45)',
  displayBorder: 'rgba(16,185,129,0.2)',
  displayGridLine: 'rgba(255,255,255,0.05)',
  // Text
  textPrimary: '#10b981',
  textSecondary: 'rgba(167,243,208,0.7)',
  textMuted: 'rgba(167,243,208,0.5)',
  textDim: 'rgba(16,185,129,0.4)',
  textSubtle: 'rgba(167,243,208,0.35)',
  // Buttons
  btnBg: 'rgba(16,185,129,0.1)',
  btnBorder: 'rgba(16,185,129,0.25)',
  btnHoverBg: 'rgba(16,185,129,0.2)',
  btnColor: '#10b981',
  // Inputs
  inputBg: 'rgba(0,0,0,0.5)',
  inputBorder: 'rgba(16,185,129,0.25)',
  inputColor: '#10b981',
  // Section labels
  pillBg: 'rgba(16,185,129,0.1)',
  pillBorder: 'rgba(16,185,129,0.28)',
  pillText: '#10b981',
  dividerLine: 'linear-gradient(90deg, rgba(16,185,129,0.35), transparent)',
  // Charts
  chartBg: 'rgba(0,0,0,0.55)',
  chartBorder: 'rgba(16,185,129,0.2)',
  chartGridStroke: 'rgba(16,185,129,0.1)',
  chartAxisFill: 'rgba(16,185,129,0.4)',
  chartAxisStroke: 'rgba(16,185,129,0.15)',
  chartTabBg: 'rgba(0,0,0,0.4)',
  chartTabBorder: 'rgba(16,185,129,0.12)',
  chartLegendColor: 'rgba(167,243,208,0.6)',
  chartTooltipBg: 'rgba(4,43,30,0.97)',
  chartHeaderBorder: 'rgba(16,185,129,0.12)',
  // Footer
  footerBg: 'rgba(2,26,16,0.5)',
  footerBorder: 'rgba(16,185,129,0.13)',
  footerText: '#065f46',
  footerSubText: '#14532d',
};

export const lightTheme = {
  isDark: false,
  // Page
  pageGradient: 'linear-gradient(135deg, #f0fdf4 0%, #d1fae5 30%, #ecfdf5 65%, #f0fdf4 100%)',
  orb1: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)',
  orb2: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
  gridColor: 'rgba(16,185,129,0.6)',
  // Header
  headerBg: 'linear-gradient(180deg, rgba(236,253,245,0.98) 0%, rgba(209,250,229,0.96) 100%)',
  headerBorder: 'rgba(16,185,129,0.3)',
  headerShadow: '0 4px 30px rgba(16,185,129,0.12)',
  // Cards
  cardBg: 'linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(240,253,244,0.96) 100%)',
  cardBorder: 'rgba(16,185,129,0.25)',
  cardShadow: '0 4px 20px rgba(16,185,129,0.08)',
  cardHoverBorder: 'rgba(16,185,129,0.55)',
  cardHoverShadow: '0 8px 30px rgba(16,185,129,0.14)',
  // Display boxes
  displayBg: 'rgba(6,95,70,0.06)',
  displayBorder: 'rgba(16,185,129,0.18)',
  displayGridLine: 'rgba(6,95,70,0.06)',
  // Text
  textPrimary: '#065f46',
  textSecondary: 'rgba(6,95,70,0.85)',
  textMuted: 'rgba(6,95,70,0.65)',
  textDim: 'rgba(16,185,129,0.5)',
  textSubtle: 'rgba(6,95,70,0.35)',
  // Buttons
  btnBg: 'rgba(16,185,129,0.1)',
  btnBorder: 'rgba(16,185,129,0.3)',
  btnHoverBg: 'rgba(16,185,129,0.2)',
  btnColor: '#065f46',
  // Inputs
  inputBg: 'rgba(255,255,255,0.85)',
  inputBorder: 'rgba(16,185,129,0.3)',
  inputColor: '#065f46',
  // Section labels
  pillBg: 'rgba(16,185,129,0.1)',
  pillBorder: 'rgba(16,185,129,0.32)',
  pillText: '#065f46',
  dividerLine: 'linear-gradient(90deg, rgba(16,185,129,0.4), transparent)',
  // Charts
  chartBg: 'rgba(255,255,255,0.75)',
  chartBorder: 'rgba(16,185,129,0.2)',
  chartGridStroke: 'rgba(16,185,129,0.12)',
  chartAxisFill: 'rgba(6,95,70,0.5)',
  chartAxisStroke: 'rgba(16,185,129,0.2)',
  chartTabBg: 'rgba(255,255,255,0.7)',
  chartTabBorder: 'rgba(16,185,129,0.18)',
  chartLegendColor: 'rgba(6,95,70,0.7)',
  chartTooltipBg: 'rgba(240,253,244,0.97)',
  chartHeaderBorder: 'rgba(16,185,129,0.15)',
  // Footer
  footerBg: 'rgba(209,250,229,0.5)',
  footerBorder: 'rgba(16,185,129,0.2)',
  footerText: '#065f46',
  footerSubText: '#047857',
};

export type Theme = typeof darkTheme;

/* ─────────────── Context ─────────────── */
interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: darkTheme,
  isDark: true,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true);
  const theme = isDark ? darkTheme : lightTheme;
  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
