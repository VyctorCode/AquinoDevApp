import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export default function GlassCard({ children, style }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(0,245,255,0.04)',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: 14,
    padding: 20,
  },
});
