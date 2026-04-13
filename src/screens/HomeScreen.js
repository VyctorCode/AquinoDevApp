import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Animated, Dimensions, Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import NeonButton from '../components/NeonButton';

const { width } = Dimensions.get('window');

const STATS = [
  { num: '150+', label: 'Projetos\nEntregues' },
  { num: '98%', label: 'Clientes\nSatisfeitos' },
  { num: '5+', label: 'Anos de\nExperiência' },
  { num: '24/7', label: 'Suporte\nDisponível' },
];

export default function HomeScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 2000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HERO */}
      <LinearGradient colors={['#020408', '#060d1a', '#020408']} style={styles.hero}>
        {/* Grid overlay */}
        <View style={styles.gridOverlay} pointerEvents="none" />

        <Animated.View style={[styles.heroGlow, { transform: [{ scale: pulseAnim }] }]} />

        <Animated.View style={[styles.heroContent, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>⚡ TECNOLOGIA DE ALTO NÍVEL</Text>
          </View>

          <Text style={styles.heroTitle}>
            Seu Negócio{'\n'}
            <Text style={styles.heroAccent}>No Próximo{'\n'}Nível</Text>
          </Text>

          <Text style={styles.heroSub}>
            Sites modernos, sistemas profissionais e programas sob medida. Do design à entrega — do jeito que você precisa.
          </Text>

          <View style={styles.heroBtns}>
            <NeonButton
              title="🚀 Fazer Pedido"
              onPress={() => navigation.navigate('Pedido')}
              style={{ flex: 1 }}
            />
            <NeonButton
              title="🎨 Designs"
              onPress={() => navigation.navigate('Designs')}
              outline
              style={{ flex: 1 }}
            />
          </View>
        </Animated.View>
      </LinearGradient>

      {/* STATS */}
      <View style={styles.statsStrip}>
        {STATS.map((s, i) => (
          <View key={i} style={styles.statItem}>
            <Text style={styles.statNum}>{s.num}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* SERVIÇOS RÁPIDOS */}
      <View style={styles.section}>
        <Text style={styles.sectionTag}>O QUE FAÇO</Text>
        <Text style={styles.sectionTitle}>Serviços <Text style={styles.neon}>Completos</Text></Text>

        {SERVICES.map((s, i) => (
          <TouchableOpacity
            key={i}
            style={styles.serviceCard}
            onPress={() => navigation.navigate('Pedido', { preset: s.preset })}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(0,245,255,0.05)', 'rgba(123,47,255,0.03)']}
              style={styles.serviceCardInner}
            >
              <View style={styles.serviceCardLeft}>
                <Text style={styles.serviceIcon}>{s.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.serviceTitle}>{s.title}</Text>
                  <Text style={styles.serviceDesc}>{s.desc}</Text>
                </View>
              </View>
              {s.popular && (
                <LinearGradient colors={[colors.neon2, colors.neon3]} style={styles.popularBadge}>
                  <Text style={styles.popularText}>🔥 Popular</Text>
                </LinearGradient>
              )}
              <Text style={styles.serviceArrow}>→</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <NeonButton
          title="Ver Todos os Serviços"
          onPress={() => navigation.navigate('Servicos')}
          outline
          style={{ marginTop: 8 }}
        />
      </View>

      {/* DEPOIMENTOS */}
      <View style={[styles.section, { backgroundColor: 'rgba(123,47,255,0.05)', paddingVertical: 28 }]}>
        <Text style={styles.sectionTag}>CLIENTES</Text>
        <Text style={styles.sectionTitle}>Quem <Text style={styles.neon}>Aprova</Text></Text>
        {TESTIMONIALS.map((t, i) => (
          <View key={i} style={styles.testCard}>
            <Text style={styles.testQuote}>"</Text>
            <Text style={styles.testText}>{t.text}</Text>
            <View style={styles.testAuthor}>
              <View style={styles.testAvatar}>
                <Text style={{ fontSize: 20 }}>{t.emoji}</Text>
              </View>
              <View>
                <Text style={styles.testName}>{t.name}</Text>
                <Text style={styles.testRole}>{t.role}</Text>
              </View>
            </View>
            <Text style={styles.stars}>★★★★★</Text>
          </View>
        ))}
      </View>

      {/* CTA FINAL */}
      <LinearGradient colors={['#020408', '#0a0520', '#020408']} style={styles.ctaSection}>
        <Text style={styles.ctaTitle}>Pronto para{'\n'}<Text style={styles.neon}>Começar?</Text></Text>
        <Text style={styles.ctaSub}>Entre em contato agora e receba uma proposta personalizada!</Text>
        <NeonButton
          title="💬 Falar no WhatsApp"
          onPress={() => Linking.openURL(`https://wa.me/5534999279983?text=${encodeURIComponent('Olá! Vim pelo app AquinoDev e quero saber mais.')}`)}
          style={{ marginTop: 20 }}
        />
      </LinearGradient>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const SERVICES = [
  { icon: '🌐', title: 'Sites Profissionais', desc: 'Modernos, rápidos e responsivos', preset: 'site' },
  { icon: '⚙️', title: 'Sistemas Modernos', desc: 'ERP, CRM e dashboards completos', preset: 'sistema', popular: true },
  { icon: '🛒', title: 'Lojas Online', desc: 'E-commerce com pagamento integrado', preset: 'loja' },
  { icon: '📱', title: 'Aplicativos Web', desc: 'Apps que funcionam sem instalar', preset: 'app' },
  { icon: '💻', title: 'Programas Sob Medida', desc: 'Software do zero para seu negócio', preset: 'programa' },
  { icon: '🔧', title: 'Manutenção & Suporte', desc: 'Suporte ágil via WhatsApp', preset: 'suporte' },
];

const TESTIMONIALS = [
  { emoji: '👩', name: 'Ana Paula M.', role: 'Empreendedora · Uberaba MG', text: 'Meu site ficou incrível! Aumentei as vendas em 40% no primeiro mês.' },
  { emoji: '👨', name: 'Carlos Eduardo R.', role: 'Empresário · Uberlândia MG', text: 'O sistema revolucionou minha empresa. Tudo automatizado. Recomendo!' },
  { emoji: '👩', name: 'Mariana Costa', role: 'Designer · BH MG', text: 'Entregou no prazo e foi além do esperado. Profissionalismo total!' },
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  hero: { minHeight: 620, justifyContent: 'center', alignItems: 'center', padding: 24, paddingTop: 80, overflow: 'hidden' },
  gridOverlay: { position: 'absolute', inset: 0, opacity: 0.03 },
  heroGlow: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(123,47,255,0.2)', top: '30%', alignSelf: 'center' },
  heroContent: { alignItems: 'center', zIndex: 2 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(0,245,255,0.06)', borderWidth: 1, borderColor: colors.glassBorder, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, marginBottom: 28 },
  badgeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.neon },
  badgeText: { fontFamily: 'Orbitron_400Regular', fontSize: 9, color: colors.neon, letterSpacing: 2 },
  heroTitle: { fontFamily: 'Orbitron_900Black', fontSize: 34, color: colors.text, textAlign: 'center', lineHeight: 44, marginBottom: 16 },
  heroAccent: { color: colors.neon },
  heroSub: { fontFamily: 'Rajdhani_400Regular', fontSize: 16, color: colors.muted, textAlign: 'center', lineHeight: 24, maxWidth: 320, marginBottom: 32 },
  heroBtns: { flexDirection: 'row', gap: 12, width: '100%' },
  statsStrip: { flexDirection: 'row', backgroundColor: 'rgba(123,47,255,0.1)', borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.glassBorder, paddingVertical: 20, justifyContent: 'space-around', flexWrap: 'wrap' },
  statItem: { alignItems: 'center', minWidth: 70, paddingHorizontal: 8 },
  statNum: { fontFamily: 'Orbitron_900Black', fontSize: 22, color: colors.neon, marginBottom: 4 },
  statLabel: { fontFamily: 'Rajdhani_400Regular', fontSize: 11, color: colors.muted, textAlign: 'center', letterSpacing: 1 },
  section: { padding: 24 },
  sectionTag: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.neon, letterSpacing: 4, textAlign: 'center', marginBottom: 8 },
  sectionTitle: { fontFamily: 'Orbitron_900Black', fontSize: 22, color: colors.text, textAlign: 'center', marginBottom: 20 },
  neon: { color: colors.neon },
  serviceCard: { marginBottom: 12, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.glassBorder },
  serviceCardInner: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  serviceCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  serviceIcon: { fontSize: 28 },
  serviceTitle: { fontFamily: 'Orbitron_700Bold', fontSize: 13, color: colors.text, marginBottom: 3 },
  serviceDesc: { fontFamily: 'Rajdhani_400Regular', fontSize: 13, color: colors.muted },
  serviceArrow: { fontFamily: 'Orbitron_700Bold', fontSize: 18, color: colors.neon },
  popularBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, marginRight: 6 },
  popularText: { fontFamily: 'Orbitron_700Bold', fontSize: 9, color: '#fff', letterSpacing: 1 },
  testCard: { backgroundColor: 'rgba(0,245,255,0.04)', borderWidth: 1, borderColor: colors.glassBorder, borderRadius: 14, padding: 20, marginBottom: 14, position: 'relative' },
  testQuote: { fontSize: 36, color: colors.neon, opacity: 0.3, fontFamily: 'Rajdhani_400Regular', lineHeight: 36, marginBottom: 8 },
  testText: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: 'rgba(232,244,255,0.8)', lineHeight: 22, fontStyle: 'italic', marginBottom: 16 },
  testAuthor: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  testAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.neon2, alignItems: 'center', justifyContent: 'center' },
  testName: { fontFamily: 'Orbitron_700Bold', fontSize: 12, color: colors.text },
  testRole: { fontFamily: 'Rajdhani_400Regular', fontSize: 12, color: colors.muted },
  stars: { position: 'absolute', top: 16, right: 16, color: colors.gold, fontSize: 12, letterSpacing: 2 },
  ctaSection: { padding: 32, alignItems: 'center' },
  ctaTitle: { fontFamily: 'Orbitron_900Black', fontSize: 26, color: colors.text, textAlign: 'center', lineHeight: 36, marginBottom: 12 },
  ctaSub: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: colors.muted, textAlign: 'center', lineHeight: 22 },
});
