import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export default function SectionHeader({ tag, title, highlight, subtitle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.tag}>{tag}</Text>
      <Text style={styles.title}>
        {title}{'\n'}
        <Text style={styles.highlight}>{highlight}</Text>
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 28,
    paddingHorizontal: 16,
  },
  tag: {
    fontFamily: 'Orbitron_400Regular',
    fontSize: 10,
    color: colors.neon,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  title: {
    fontFamily: 'Orbitron_900Black',
    fontSize: 24,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 10,
  },
  highlight: {
    color: colors.neon,
  },
  subtitle: {
    fontFamily: 'Rajdhani_400Regular',
    fontSize: 15,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 320,
  },
});
