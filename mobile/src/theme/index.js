// Design tokens mirroring the web app's CSS variables
export const colors = {
  ink: '#0f0e0d',
  paper: '#f4f0e8',
  cream: '#ede8db',
  gold: '#c9a84c',
  goldLight: '#e8d5a3',
  red: '#b83232',
  blue: '#2b4c8c',
  midGray: '#6b6b6b',
  lightGray: '#d8d4cc',
  white: '#ffffff',
  border: '#d8d4cc',
};

export const fonts = {
  serif: 'PlayfairDisplay_700Bold',
  serifRegular: 'PlayfairDisplay_400Regular',
  sans: 'DMSans_400Regular',
  sansMedium: 'DMSans_500Medium',
  sansBold: 'DMSans_700Bold',
  mono: 'DMSans_400Regular', // fallback until DMMono loads
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const radius = {
  sm: 2,
  md: 4,
  lg: 8,
};

export const typography = {
  h1: { fontSize: 32, lineHeight: 40, fontFamily: 'PlayfairDisplay_700Bold', color: colors.ink },
  h2: { fontSize: 26, lineHeight: 34, fontFamily: 'PlayfairDisplay_700Bold', color: colors.ink },
  h3: { fontSize: 20, lineHeight: 28, fontFamily: 'PlayfairDisplay_700Bold', color: colors.ink },
  h4: { fontSize: 17, lineHeight: 24, fontFamily: 'PlayfairDisplay_700Bold', color: colors.ink },
  body: { fontSize: 15, lineHeight: 23, fontFamily: 'DMSans_400Regular', color: colors.ink },
  bodySmall: { fontSize: 13, lineHeight: 20, fontFamily: 'DMSans_400Regular', color: colors.ink },
  label: { fontSize: 11, lineHeight: 16, fontFamily: 'DMSans_500Medium', color: colors.midGray, letterSpacing: 0.8, textTransform: 'uppercase' },
  caption: { fontSize: 11, lineHeight: 16, fontFamily: 'DMSans_400Regular', color: colors.midGray },
};

export const shadows = {
  card: {
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
};
