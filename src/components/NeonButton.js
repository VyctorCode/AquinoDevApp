import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';

export default function NeonButton({ title, onPress, outline = false, style, icon }) {
  if (outline) {
    return (
      <TouchableOpacity style={[styles.outline, style]} onPress={onPress} activeOpacity={0.8}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={styles.outlineText}>{title}</Text>
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={[styles.wrapper, style]}>
      <LinearGradient
        colors={[colors.neon2, colors.neon]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: colors.neon,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 28,
    gap: 8,
  },
  text: {
    fontFamily: 'Orbitron_700Bold',
    fontSize: 12,
    color: '#000',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  outline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    paddingHorizontal: 28,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    gap: 8,
  },
  outlineText: {
    fontFamily: 'Orbitron_700Bold',
    fontSize: 12,
    color: colors.text,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  icon: {
    fontSize: 16,
  },
});
