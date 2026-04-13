import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import NeonButton from '../components/NeonButton';

const WP = '5534999279983';

export default function ContatoScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [tel, setTel] = useState('');
  const [tipo, setTipo] = useState('');
  const [msg, setMsg] = useState('');

  const openWP = (txt) => Linking.openURL(`https://wa.me/${WP}?text=${encodeURIComponent(txt || 'Olá! Vim pelo app AquinoDev!')}`);
  const openInsta = () => Linking.openURL('https://instagram.com/engenheiro_de__software');

  const sendForm = () => {
    if (!nome || !tel) { Alert.alert('Atenção', 'Preencha nome e telefone!'); return; }
    const text = `Olá! Vim pelo app AquinoDev 🚀\n\n*Nome:* ${nome}\n*Telefone:* ${tel}\n*Projeto:* ${tipo || 'Não informado'}\n*Mensagem:* ${msg || 'Quero saber mais.'}`;
    openWP(text);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}
      <LinearGradient colors={['#060d1a', '#020408']} style={styles.header}>
        <Text style={styles.tag}>FALE COMIGO</Text>
        <Text style={styles.title}>Vamos Criar{'\n'}<Text style={styles.neon}>Algo Incrível</Text></Text>
        <Text style={styles.subtitle}>Descreva seu projeto e entro em contato com uma proposta personalizada.</Text>
      </LinearGradient>

      {/* CANAIS */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>CANAIS DE CONTATO</Text>

        <TouchableOpacity style={styles.channel} onPress={() => openWP()} activeOpacity={0.8}>
          <LinearGradient colors={['rgba(37,211,102,0.15)', 'rgba(37,211,102,0.05)']} style={styles.channelGrad}>
            <View style={[styles.channelIcon, { backgroundColor: 'rgba(37,211,102,0.2)' }]}>
              <Text style={{ fontSize: 26 }}>💬</Text>
            </View>
            <View style={styles.channelInfo}>
              <Text style={styles.channelLabel}>WhatsApp</Text>
              <Text style={styles.channelValue}>(34) 99927-9983</Text>
              <Text style={styles.channelSub}>Resposta rápida · Atendimento 24h</Text>
            </View>
            <Text style={[styles.channelArrow, { color: '#25d366' }]}>→</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.channel} onPress={openInsta} activeOpacity={0.8}>
          <LinearGradient colors={['rgba(123,47,255,0.15)', 'rgba(255,47,123,0.05)']} style={styles.channelGrad}>
            <View style={[styles.channelIcon, { backgroundColor: 'rgba(123,47,255,0.2)' }]}>
              <Text style={{ fontSize: 26 }}>📸</Text>
            </View>
            <View style={styles.channelInfo}>
              <Text style={styles.channelLabel}>Instagram</Text>
              <Text style={styles.channelValue}>@engenheiro_de__software</Text>
              <Text style={styles.channelSub}>Portfólio e novidades</Text>
            </View>
            <Text style={[styles.channelArrow, { color: colors.neon2 }]}>→</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.channel}>
          <LinearGradient colors={['rgba(0,245,255,0.08)', 'rgba(0,245,255,0.02)']} style={styles.channelGrad}>
            <View style={[styles.channelIcon, { backgroundColor: 'rgba(0,245,255,0.1)' }]}>
              <Text style={{ fontSize: 26 }}>📍</Text>
            </View>
            <View style={styles.channelInfo}>
              <Text style={styles.channelLabel}>Localização</Text>
              <Text style={styles.channelValue}>Minas Gerais, Brasil</Text>
              <Text style={styles.channelSub}>Atendo todo o Brasil online</Text>
            </View>
          </LinearGradient>
        </View>
      </View>

      {/* FORMULÁRIO */}
      <View style={styles.form}>
        <Text style={styles.formTitle}>💼 Solicite um Orçamento</Text>

        <Text style={styles.fieldLabel}>Seu Nome</Text>
        <TextInput style={styles.input} placeholder="Nome completo" placeholderTextColor={colors.muted} value={nome} onChangeText={setNome} />

        <Text style={styles.fieldLabel}>WhatsApp / Telefone</Text>
        <TextInput style={styles.input} placeholder="(00) 00000-0000" placeholderTextColor={colors.muted} value={tel} onChangeText={setTel} keyboardType="phone-pad" />

        <Text style={styles.fieldLabel}>Tipo de Projeto</Text>
        <TextInput style={styles.input} placeholder="Ex: Site, Sistema, Loja Online..." placeholderTextColor={colors.muted} value={tipo} onChangeText={setTipo} />

        <Text style={styles.fieldLabel}>Conte sobre seu projeto</Text>
        <TextInput style={[styles.input, { height: 110, textAlignVertical: 'top' }]} placeholder="Descreva o que você precisa..." placeholderTextColor={colors.muted} value={msg} onChangeText={setMsg} multiline />

        <NeonButton title="💬 Enviar pelo WhatsApp" onPress={sendForm} style={{ marginTop: 8 }} />
      </View>

      {/* ATALHOS */}
      <View style={styles.shortcuts}>
        <Text style={styles.shortcutsTitle}>Atalhos Rápidos</Text>
        <View style={styles.shortcutGrid}>
          {[
            { icon: '🌐', label: 'Pedir Site', action: () => navigation.navigate('Pedido', { preset: 'site' }) },
            { icon: '⚙️', label: 'Pedir Sistema', action: () => navigation.navigate('Pedido', { preset: 'sistema' }) },
            { icon: '🎨', label: 'Ver Designs', action: () => navigation.navigate('Designs') },
            { icon: '🛒', label: 'Pedir Loja', action: () => navigation.navigate('Pedido', { preset: 'loja' }) },
          ].map((s, i) => (
            <TouchableOpacity key={i} style={styles.shortcutBtn} onPress={s.action} activeOpacity={0.8}>
              <Text style={styles.shortcutIcon}>{s.icon}</Text>
              <Text style={styles.shortcutLabel}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 28, paddingTop: 40, alignItems: 'center' },
  tag: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.neon, letterSpacing: 4, marginBottom: 10 },
  title: { fontFamily: 'Orbitron_900Black', fontSize: 26, color: colors.text, textAlign: 'center', lineHeight: 34, marginBottom: 12 },
  neon: { color: colors.neon },
  subtitle: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: colors.muted, textAlign: 'center', lineHeight: 22 },
  section: { padding: 20 },
  sectionLabel: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.neon, letterSpacing: 4, marginBottom: 14 },
  channel: { marginBottom: 12, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: colors.glassBorder },
  channelGrad: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  channelIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  channelInfo: { flex: 1 },
  channelLabel: { fontFamily: 'Orbitron_400Regular', fontSize: 9, color: colors.muted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 3 },
  channelValue: { fontFamily: 'Orbitron_700Bold', fontSize: 13, color: colors.text, marginBottom: 2 },
  channelSub: { fontFamily: 'Rajdhani_400Regular', fontSize: 12, color: colors.muted },
  channelArrow: { fontFamily: 'Orbitron_700Bold', fontSize: 18 },
  form: { margin: 20, backgroundColor: 'rgba(0,245,255,0.04)', borderWidth: 1, borderColor: colors.glassBorder, borderRadius: 16, padding: 20 },
  formTitle: { fontFamily: 'Orbitron_700Bold', fontSize: 14, color: colors.text, marginBottom: 20 },
  fieldLabel: { fontFamily: 'Orbitron_400Regular', fontSize: 9, color: colors.muted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 7, marginTop: 4 },
  input: { backgroundColor: 'rgba(255,255,255,0.03)', borderWidth: 1, borderColor: colors.glassBorder, borderRadius: 8, padding: 13, color: colors.text, fontFamily: 'Rajdhani_400Regular', fontSize: 15, marginBottom: 14 },
  shortcuts: { padding: 20 },
  shortcutsTitle: { fontFamily: 'Orbitron_700Bold', fontSize: 13, color: colors.text, marginBottom: 14 },
  shortcutGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  shortcutBtn: { flex: 1, minWidth: '45%', backgroundColor: 'rgba(0,245,255,0.04)', borderWidth: 1, borderColor: colors.glassBorder, borderRadius: 12, padding: 16, alignItems: 'center', gap: 8 },
  shortcutIcon: { fontSize: 28 },
  shortcutLabel: { fontFamily: 'Orbitron_700Bold', fontSize: 10, color: colors.text, letterSpacing: 1, textAlign: 'center' },
});
