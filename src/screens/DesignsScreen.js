import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import NeonButton from '../components/NeonButton';

const { width } = Dimensions.get('window');

const FILTERS = ['Todos', 'Moderno', 'Elegante', 'Bold', 'Minimalista', 'Colorido'];

const DESIGNS = [
  { name: 'Tech Dark Neon', cat: 'Moderno', icon: '🌐', tag: 'TECH · DARK', bg: ['#020408', '#0a1628'], accent: '#00f5ff', tags: ['Dark', 'Neon', 'Tech'], desc: 'Fundo escuro com detalhes neon. Ideal para tecnologia e startups.' },
  { name: 'Gold Luxury', cat: 'Elegante', icon: '👑', tag: 'LUXURY', bg: ['#0d0d0d', '#1a1200'], accent: '#ffd700', tags: ['Luxury', 'Dourado', 'Premium'], desc: 'Sofisticado em preto e dourado. Para negócios premium e consultoria.' },
  { name: 'Bold Purple', cat: 'Bold', icon: '🔥', tag: 'BOLD · VIBRANT', bg: ['#1a0028', '#2d0050'], accent: '#ff2f7b', tags: ['Bold', 'Roxo', 'Jovem'], desc: 'Roxo intenso e vibrante. Para marcas jovens, moda e entretenimento.' },
  { name: 'Clean White', cat: 'Minimalista', icon: '🤍', tag: 'MINIMAL', bg: ['#f0f0f0', '#e0e0e0'], accent: '#333333', tags: ['Clean', 'Claro', 'Profissional'], desc: 'Limpo e profissional. Ideal para clínicas, fotografia e arquitetura.' },
  { name: 'Ocean Blue', cat: 'Colorido', icon: '🌊', tag: 'OCEAN BLUE', bg: ['#001a33', '#003366'], accent: '#00aaff', tags: ['Azul', 'Confiança', 'Corporativo'], desc: 'Azul transmite confiança. Ótimo para saúde, finanças e seguros.' },
  { name: 'Nature Green', cat: 'Colorido', icon: '🌿', tag: 'NATURE GREEN', bg: ['#0a2e0a', '#1a4e1a'], accent: '#00cc66', tags: ['Verde', 'Natural', 'Saúde'], desc: 'Verde natural e acolhedor. Para alimentação, saúde e pet shop.' },
  { name: 'Fire Red', cat: 'Bold', icon: '🔴', tag: 'FIRE RED', bg: ['#1a0000', '#3d0000'], accent: '#ff4444', tags: ['Vermelho', 'Energia', 'Impacto'], desc: 'Vermelho impactante. Para academias, lanchonetes e serviços rápidos.' },
  { name: 'Diamond Dark', cat: 'Elegante', icon: '💎', tag: 'DIAMANTE', bg: ['#0a0a14', '#14141e'], accent: '#c8b8ff', tags: ['Dark', 'Lilás', 'Luxo'], desc: 'Escuro e refinado com tons lilás. Para salões e joalherias.' },
  { name: 'Cyber Orange', cat: 'Moderno', icon: '🚀', tag: 'CYBER ORANGE', bg: ['#0d0d1a', '#1a1a2e'], accent: '#ff9900', tags: ['Dark', 'Laranja', 'Industrial'], desc: 'Dark com laranja vibrante. Para oficinas, construção e indústria.' },
];

export default function DesignsScreen({ navigation }) {
  const [filter, setFilter] = useState('Todos');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'Todos' ? DESIGNS : DESIGNS.filter(d => d.cat === filter);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.tag}>ESCOLHA SEU ESTILO</Text>
        <Text style={styles.title}>Designs <Text style={styles.neon}>Prontos</Text></Text>
        <Text style={styles.subtitle}>Escolha o estilo que combina com seu negócio. Cada design é personalizado com sua identidade.</Text>
      </View>

      {/* FILTERS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll} contentContainerStyle={styles.filters}>
        {FILTERS.map(f => (
          <TouchableOpacity key={f} style={[styles.filterBtn, filter === f && styles.filterActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* DESIGN CARDS */}
      <View style={styles.grid}>
        {filtered.map((d, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.card, selected === d.name && styles.cardSelected]}
            onPress={() => setSelected(d.name)}
            activeOpacity={0.85}
          >
            {/* Preview */}
            <LinearGradient colors={d.bg} style={styles.preview}>
              <Text style={styles.previewIcon}>{d.icon}</Text>
              <Text style={[styles.previewTag, { color: d.accent }]}>{d.tag}</Text>
              <View style={styles.previewBar}>
                <View style={[styles.barDot, { backgroundColor: d.accent, width: 28 }]} />
                <View style={[styles.barDot, { backgroundColor: d.accent, opacity: 0.5, width: 16 }]} />
                <View style={[styles.barDot, { backgroundColor: d.accent, opacity: 0.3, width: 10 }]} />
              </View>
            </LinearGradient>

            {/* Info */}
            <View style={styles.cardBody}>
              <Text style={styles.cardCat}>{d.cat}</Text>
              <Text style={styles.cardName}>{d.name}</Text>
              <Text style={styles.cardDesc}>{d.desc}</Text>
              <View style={styles.tags}>
                {d.tags.map(t => <View key={t} style={styles.tagChip}><Text style={styles.tagText}>{t}</Text></View>)}
              </View>

              {selected === d.name ? (
                <LinearGradient colors={['#00ff88', colors.neon]} style={styles.selectBtn}>
                  <Text style={styles.selectBtnText}>✅ Selecionado!</Text>
                </LinearGradient>
              ) : (
                <TouchableOpacity style={styles.selectBtnOutline} onPress={() => setSelected(d.name)}>
                  <Text style={styles.selectBtnOutlineText}>✓ Escolher Este Design</Text>
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* CTA */}
      <View style={styles.ctaBox}>
        {selected && (
          <View style={styles.selectedInfo}>
            <Text style={styles.selectedInfoText}>Design escolhido: <Text style={{ color: colors.neon }}>{selected}</Text></Text>
          </View>
        )}
        <NeonButton
          title={selected ? `🚀 Pedir com Design ${selected}` : '🎨 Quero Design Exclusivo'}
          onPress={() => navigation.navigate('Pedido', { design: selected || 'Exclusivo' })}
        />
        <Text style={styles.ctaNote}>Não encontrou? Crio um design 100% exclusivo para você!</Text>
      </View>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 24, paddingTop: 32, alignItems: 'center' },
  tag: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.neon, letterSpacing: 4, marginBottom: 8 },
  title: { fontFamily: 'Orbitron_900Black', fontSize: 26, color: colors.text, textAlign: 'center', marginBottom: 10 },
  neon: { color: colors.neon },
  subtitle: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: colors.muted, textAlign: 'center', lineHeight: 22 },
  filtersScroll: { marginBottom: 20 },
  filters: { paddingHorizontal: 20, gap: 10, flexDirection: 'row' },
  filterBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6, borderWidth: 1, borderColor: colors.glassBorder, backgroundColor: 'rgba(0,245,255,0.04)' },
  filterActive: { borderColor: colors.neon, backgroundColor: 'rgba(0,245,255,0.1)' },
  filterText: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.muted, letterSpacing: 2 },
  filterTextActive: { color: colors.neon },
  grid: { paddingHorizontal: 20, gap: 16 },
  card: { borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: colors.glassBorder, backgroundColor: 'rgba(0,245,255,0.03)' },
  cardSelected: { borderColor: colors.neon, borderWidth: 2 },
  preview: { height: 160, alignItems: 'center', justifyContent: 'center', gap: 8 },
  previewIcon: { fontSize: 36 },
  previewTag: { fontFamily: 'Orbitron_400Regular', fontSize: 10, letterSpacing: 3 },
  previewBar: { flexDirection: 'row', gap: 6, marginTop: 4 },
  barDot: { height: 3, borderRadius: 3 },
  cardBody: { padding: 18 },
  cardCat: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.neon, letterSpacing: 2, marginBottom: 4 },
  cardName: { fontFamily: 'Orbitron_700Bold', fontSize: 15, color: colors.text, marginBottom: 6 },
  cardDesc: { fontFamily: 'Rajdhani_400Regular', fontSize: 14, color: colors.muted, lineHeight: 20, marginBottom: 12 },
  tags: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 14 },
  tagChip: { backgroundColor: 'rgba(0,245,255,0.07)', borderWidth: 1, borderColor: 'rgba(0,245,255,0.15)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 },
  tagText: { fontFamily: 'Rajdhani_400Regular', fontSize: 11, color: colors.muted },
  selectBtn: { paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  selectBtnText: { fontFamily: 'Orbitron_700Bold', fontSize: 11, color: '#000', letterSpacing: 2 },
  selectBtnOutline: { paddingVertical: 11, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: colors.neon },
  selectBtnOutlineText: { fontFamily: 'Orbitron_700Bold', fontSize: 11, color: colors.neon, letterSpacing: 1 },
  ctaBox: { padding: 24, alignItems: 'center', gap: 12 },
  selectedInfo: { backgroundColor: 'rgba(0,245,255,0.08)', borderWidth: 1, borderColor: 'rgba(0,245,255,0.2)', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10, width: '100%', alignItems: 'center' },
  selectedInfoText: { fontFamily: 'Rajdhani_600SemiBold', fontSize: 14, color: colors.text },
  ctaNote: { fontFamily: 'Rajdhani_400Regular', fontSize: 13, color: colors.muted, textAlign: 'center' },
});
