import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import NeonButton from '../components/NeonButton';

const SISTEMAS = [
  { icon: '📅', name: 'Agendamento Online', desc: 'Clientes agendam horários diretamente pelo app, sem ligações.', features: ['Calendário em tempo real', 'Confirmação automática', 'Lembretes por WhatsApp', 'Gestão de horários'] },
  { icon: '📖', name: 'Catálogo Digital', desc: 'Mostre seus produtos e serviços de forma organizada e bonita.', features: ['Categorias de produtos', 'Fotos e descrições', 'Filtros de busca', 'Pedido via WhatsApp'] },
  { icon: '🛒', name: 'Loja Online', desc: 'Venda 24h por dia com carrinho, pagamento e entrega integrados.', features: ['Carrinho de compras', 'Pix, cartão e boleto', 'Controle de estoque', 'Relatórios de vendas'] },
  { icon: '📋', name: 'Cadastro e Gestão', desc: 'Controle seus produtos, clientes e serviços em um só lugar.', features: ['Cadastro de produtos', 'Ficha de clientes', 'Histórico de compras', 'Relatórios gerenciais'] },
  { icon: '💰', name: 'Sistema Financeiro', desc: 'Controle entradas, saídas, fluxo de caixa e lucros do negócio.', features: ['Controle de caixa', 'Contas a pagar/receber', 'Relatórios financeiros', 'Gráficos de desempenho'] },
  { icon: '🛵', name: 'Delivery / Pedidos', desc: 'Receba pedidos online e gerencie entregas profissionalmente.', features: ['Cardápio digital', 'Pedidos em tempo real', 'Status da entrega', 'Integração com apps'] },
  { icon: '⚙️', name: 'ERP Completo', desc: 'Sistema completo para automatizar toda a operação da empresa.', features: ['Vendas e estoque', 'Financeiro integrado', 'Multi-usuário', 'Dashboard gerencial'] },
  { icon: '✨', name: 'Personalizado', desc: 'Não encontrou? Criamos juntos o sistema perfeito para você.', features: ['100% personalizado', 'Qualquer funcionalidade', 'Do zero ao lançamento'] },
];

export default function SistemasScreen({ navigation }) {
  const [selected, setSelected] = useState([]);

  const toggle = (name) => {
    setSelected(prev => prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.tag}>QUAL SISTEMA VOCÊ PRECISA?</Text>
        <Text style={styles.title}>Escolha o Sistema <Text style={styles.neon}>Ideal</Text></Text>
        <Text style={styles.subtitle}>Selecione o tipo de sistema. Pode escolher mais de um!</Text>
      </View>

      <View style={styles.grid}>
        {SISTEMAS.map((s, i) => {
          const isSelected = selected.includes(s.name);
          return (
            <TouchableOpacity key={i} onPress={() => toggle(s.name)} activeOpacity={0.85}>
              <LinearGradient
                colors={isSelected ? ['rgba(0,245,255,0.1)', 'rgba(123,47,255,0.08)'] : ['rgba(0,245,255,0.03)', 'transparent']}
                style={[styles.card, isSelected && styles.cardSelected]}
              >
                {/* Check */}
                <View style={[styles.check, isSelected && styles.checkActive]}>
                  {isSelected && <Text style={styles.checkText}>✓</Text>}
                </View>

                <Text style={styles.cardIcon}>{s.icon}</Text>
                <Text style={styles.cardName}>{s.name}</Text>
                <Text style={styles.cardDesc}>{s.desc}</Text>

                <View style={styles.features}>
                  {s.features.map((f, fi) => (
                    <View key={fi} style={styles.featureItem}>
                      <Text style={styles.featureDot}>›</Text>
                      <Text style={styles.featureText}>{f}</Text>
                    </View>
                  ))}
                </View>
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </View>

      {selected.length > 0 && (
        <View style={styles.ctaBox}>
          <View style={styles.selectedBox}>
            <Text style={styles.selectedLabel}>✅ Selecionado:</Text>
            <Text style={styles.selectedItems}>{selected.join(' · ')}</Text>
          </View>
          <NeonButton
            title="🚀 Pedir Sistema Selecionado"
            onPress={() => navigation.navigate('Pedido', { sistemas: selected })}
          />
        </View>
      )}

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 24, paddingTop: 32, alignItems: 'center' },
  tag: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.neon, letterSpacing: 4, marginBottom: 8 },
  title: { fontFamily: 'Orbitron_900Black', fontSize: 24, color: colors.text, textAlign: 'center', marginBottom: 10 },
  neon: { color: colors.neon },
  subtitle: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: colors.muted, textAlign: 'center', lineHeight: 22 },
  grid: { paddingHorizontal: 20, gap: 14 },
  card: { borderRadius: 14, padding: 20, borderWidth: 1, borderColor: colors.glassBorder, position: 'relative' },
  cardSelected: { borderColor: colors.neon, borderWidth: 2 },
  check: { position: 'absolute', top: 14, right: 14, width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: colors.glassBorder, alignItems: 'center', justifyContent: 'center' },
  checkActive: { backgroundColor: colors.neon, borderColor: colors.neon },
  checkText: { fontFamily: 'Orbitron_700Bold', fontSize: 12, color: '#000' },
  cardIcon: { fontSize: 36, marginBottom: 10 },
  cardName: { fontFamily: 'Orbitron_700Bold', fontSize: 14, color: colors.text, marginBottom: 6 },
  cardDesc: { fontFamily: 'Rajdhani_400Regular', fontSize: 14, color: colors.muted, lineHeight: 20, marginBottom: 12 },
  features: { gap: 5 },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  featureDot: { color: colors.neon, fontSize: 16, lineHeight: 20 },
  featureText: { fontFamily: 'Rajdhani_400Regular', fontSize: 13, color: 'rgba(232,244,255,0.65)' },
  ctaBox: { padding: 24, gap: 14 },
  selectedBox: { backgroundColor: 'rgba(0,245,255,0.06)', borderWidth: 1, borderColor: 'rgba(0,245,255,0.2)', borderRadius: 10, padding: 14 },
  selectedLabel: { fontFamily: 'Orbitron_700Bold', fontSize: 11, color: colors.neon, marginBottom: 6 },
  selectedItems: { fontFamily: 'Rajdhani_600SemiBold', fontSize: 14, color: colors.text, lineHeight: 20 },
});
