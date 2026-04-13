import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const typography = StyleSheet.create({
  h1: {
    fontFamily: 'Orbitron_900Black',
    fontSize: 32,
    color: colors.text,
    lineHeight: 40,
  },
  h2: {
    fontFamily: 'Orbitron_700Bold',
    fontSize: 22,
    color: colors.text,
    lineHeight: 30,
  },
  h3: {
    fontFamily: 'Orbitron_700Bold',
    fontSize: 16,
    color: colors.text,
  },
  body: {
    fontFamily: 'Rajdhani_400Regular',
    fontSize: 16,
    color: colors.muted,
    lineHeight: 24,
  },
  label: {
    fontFamily: 'Rajdhani_600SemiBold',
    fontSize: 12,
    color: colors.muted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  neon: {
    fontFamily: 'Orbitron_700Bold',
    fontSize: 14,
    color: colors.neon,
    letterSpacing: 2,
  },
});
