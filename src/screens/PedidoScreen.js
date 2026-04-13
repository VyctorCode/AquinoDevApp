import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Linking, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import NeonButton from '../components/NeonButton';

const TIPOS = [
  { icon: '🌐', label: 'Site', val: 'Site Profissional' },
  { icon: '⚙️', label: 'Sistema', val: 'Sistema Web' },
  { icon: '🛒', label: 'Loja', val: 'Loja Online' },
  { icon: '📱', label: 'Aplicativo', val: 'Aplicativo' },
  { icon: '💻', label: 'Programa', val: 'Programa Desktop' },
  { icon: '🔧', label: 'Manutenção', val: 'Manutenção' },
  { icon: '🤔', label: 'Não sei', val: 'Não sei ainda' },
  { icon: '✨', label: 'Outro', val: 'Outro' },
];

const FUNCS = [
  { icon: '📅', label: 'Agendamento', val: 'Agendamento' },
  { icon: '📖', label: 'Catálogo', val: 'Catálogo' },
  { icon: '💳', label: 'Pagamento', val: 'Pagamento Online' },
  { icon: '💬', label: 'WhatsApp', val: 'WhatsApp' },
  { icon: '🔐', label: 'Painel Admin', val: 'Painel Admin' },
  { icon: '📝', label: 'Blog', val: 'Blog/Notícias' },
  { icon: '🛵', label: 'Delivery', val: 'Delivery' },
  { icon: '📍', label: 'Mapa', val: 'Mapa/Localização' },
];

const DESIGNS = [
  'Tech Dark Neon', 'Gold Luxury', 'Bold Purple', 'Clean White',
  'Ocean Blue', 'Nature Green', 'Fire Red', 'Diamond Dark',
  'Cyber Orange', 'Quero design exclusivo',
];

const SEGMENTOS = [
  'Alimentação / Restaurante', 'Beleza / Estética', 'Saúde / Clínica',
  'Educação / Cursos', 'Varejo / Loja', 'Serviços Gerais',
  'Construção / Reforma', 'Tecnologia', 'Pet Shop',
  'Academia / Esportes', 'Jurídico / Contabilidade', 'Outro',
];

export default function PedidoScreen({ route }) {
  const [step, setStep] = useState(1);
  const [tipos, setTipos] = useState([]);
  const [design, setDesign] = useState('');
  const [funcs, setFuncs] = useState([]);
  const [nome, setNome] = useState('');
  const [tel, setTel] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [segmento, setSegmento] = useState('');
  const [obs, setObs] = useState('');
  const [showSegmentos, setShowSegmentos] = useState(false);
  const [showDesigns, setShowDesigns] = useState(false);

  useEffect(() => {
    if (route.params?.preset) {
      const map = { site:'Site Profissional', sistema:'Sistema Web', loja:'Loja Online', app:'Aplicativo', programa:'Programa Desktop', suporte:'Manutenção' };
      const val = map[route.params.preset];
      if (val) setTipos([val]);
    }
    if (route.params?.design) setDesign(route.params.design);
    if (route.params?.sistemas) setTipos(route.params.sistemas);
  }, [route.params]);

  const toggleTipo = (val) => setTipos(p => p.includes(val) ? p.filter(v => v !== val) : [...p, val]);
  const toggleFunc = (val) => setFuncs(p => p.includes(val) ? p.filter(v => v !== val) : [...p, val]);

  const next = () => {
    if (step === 1 && tipos.length === 0) { Alert.alert('Atenção', 'Selecione pelo menos uma opção!'); return; }
    if (step === 3 && (!nome || !tel)) { Alert.alert('Atenção', 'Preencha seu nome e WhatsApp!'); return; }
    if (step < 4) setStep(s => s + 1);
  };

  const send = () => {
    const msg =
      `🚀 *NOVO PEDIDO — AquinoDev*\n\n` +
      `👤 *Nome:* ${nome}\n` +
      `📱 *WhatsApp:* ${tel}\n` +
      `🏢 *Empresa:* ${empresa || 'Não informado'}\n` +
      `🏷️ *Segmento:* ${segmento || 'Não informado'}\n\n` +
      `💼 *Tipo de Projeto:* ${tipos.join(', ')}\n` +
      `🎨 *Design:* ${design || 'A definir'}\n` +
      `⚙️ *Funcionalidades:* ${funcs.join(', ') || 'A definir'}\n\n` +
      `📝 *Obs:* ${obs || 'Nenhuma'}\n\n` +
      `_Pedido feito pelo App AquinoDev_`;
    Linking.openURL(`https://wa.me/5534999279983?text=${encodeURIComponent(msg)}`);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* PROGRESS BAR */}
        <View style={styles.progressBar}>
          {[1,2,3,4].map(s => (
            <View key={s} style={[styles.progressStep, s <= step && styles.progressActive, s < step && styles.progressDone]} />
          ))}
        </View>
        <Text style={styles.stepLabel}>Passo {step} de 4</Text>

        {/* STEP 1 */}
        {step === 1 && (
          <View style={styles.stepBox}>
            <Text style={styles.stepTitle}>O que você precisa?</Text>
            <Text style={styles.stepSub}>Selecione o tipo de projeto. Pode escolher mais de um!</Text>
            <View style={styles.choiceGrid}>
              {TIPOS.map((t, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.choiceCard, tipos.includes(t.val) && styles.choiceActive]}
                  onPress={() => toggleTipo(t.val)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.choiceIcon}>{t.icon}</Text>
                  <Text style={[styles.choiceLabel, tipos.includes(t.val) && styles.choiceLabelActive]}>{t.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <View style={styles.stepBox}>
            <Text style={styles.stepTitle}>Design e Funcionalidades</Text>
            <Text style={styles.stepSub}>Como você imagina seu projeto?</Text>

            <Text style={styles.fieldLabel}>Estilo de Design</Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => setShowDesigns(!showDesigns)}>
              <Text style={design ? styles.dropdownValue : styles.dropdownPlaceholder}>
                {design || 'Selecione um estilo...'}
              </Text>
              <Text style={styles.dropdownArrow}>{showDesigns ? '▲' : '▼'}</Text>
            </TouchableOpacity>
            {showDesigns && (
              <View style={styles.dropdownList}>
                {DESIGNS.map(d => (
                  <TouchableOpacity key={d} style={[styles.dropdownItem, design === d && styles.dropdownItemActive]} onPress={() => { setDesign(d); setShowDesigns(false); }}>
                    <Text style={[styles.dropdownItemText, design === d && { color: colors.neon }]}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Text style={[styles.fieldLabel, { marginTop: 20 }]}>Funcionalidades Desejadas</Text>
            <View style={styles.choiceGrid}>
              {FUNCS.map((f, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.choiceCard, funcs.includes(f.val) && styles.choiceActive]}
                  onPress={() => toggleFunc(f.val)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.choiceIcon}>{f.icon}</Text>
                  <Text style={[styles.choiceLabel, funcs.includes(f.val) && styles.choiceLabelActive]}>{f.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <View style={styles.stepBox}>
            <Text style={styles.stepTitle}>Seus Dados de Contato</Text>
            <Text style={styles.stepSub}>Para eu entrar em contato com a proposta.</Text>

            <Text style={styles.fieldLabel}>Seu Nome *</Text>
            <TextInput style={styles.input} placeholder="Nome completo" placeholderTextColor={colors.muted} value={nome} onChangeText={setNome} />

            <Text style={styles.fieldLabel}>WhatsApp *</Text>
            <TextInput style={styles.input} placeholder="(34) 99999-9999" placeholderTextColor={colors.muted} value={tel} onChangeText={setTel} keyboardType="phone-pad" />

            <Text style={styles.fieldLabel}>Nome do Negócio / Empresa</Text>
            <TextInput style={styles.input} placeholder="Ex: Salão da Maria, Loja do João..." placeholderTextColor={colors.muted} value={empresa} onChangeText={setEmpresa} />

            <Text style={styles.fieldLabel}>Segmento / Ramo</Text>
            <TouchableOpacity style={styles.dropdown} onPress={() => setShowSegmentos(!showSegmentos)}>
              <Text style={segmento ? styles.dropdownValue : styles.dropdownPlaceholder}>{segmento || 'Selecione...'}</Text>
              <Text style={styles.dropdownArrow}>{showSegmentos ? '▲' : '▼'}</Text>
            </TouchableOpacity>
            {showSegmentos && (
              <View style={styles.dropdownList}>
                {SEGMENTOS.map(s => (
                  <TouchableOpacity key={s} style={[styles.dropdownItem, segmento === s && styles.dropdownItemActive]} onPress={() => { setSegmento(s); setShowSegmentos(false); }}>
                    <Text style={[styles.dropdownItemText, segmento === s && { color: colors.neon }]}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <View style={styles.stepBox}>
            <Text style={styles.stepTitle}>Confirme seu Pedido</Text>
            <Text style={styles.stepSub}>Revise e envie pelo WhatsApp!</Text>

            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>📋 RESUMO DO PEDIDO</Text>
              {[
                ['Tipo de Projeto', tipos.join(', ') || '—'],
                ['Design', design || 'A definir'],
                ['Funcionalidades', funcs.join(', ') || 'A definir'],
                ['Nome', nome],
                ['WhatsApp', tel],
                ['Empresa', empresa || '—'],
                ['Segmento', segmento || '—'],
              ].map(([k, v]) => (
                <View key={k} style={styles.summaryRow}>
                  <Text style={styles.summaryKey}>{k}</Text>
                  <Text style={styles.summaryVal}>{v}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Observações Adicionais</Text>
            <TextInput
              style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
              placeholder="Prazo desejado, referências, detalhes extras..."
              placeholderTextColor={colors.muted}
              value={obs}
              onChangeText={setObs}
              multiline
            />
          </View>
        )}

        {/* NAV BUTTONS */}
        <View style={styles.navBtns}>
          {step > 1 && (
            <NeonButton title="← Voltar" onPress={() => setStep(s => s - 1)} outline style={{ flex: 1 }} />
          )}
          {step < 4 ? (
            <NeonButton title="Próximo →" onPress={next} style={{ flex: 1 }} />
          ) : (
            <NeonButton title="💬 Enviar pelo WhatsApp" onPress={send} style={{ flex: 2 }} />
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  progressBar: { flexDirection: 'row', gap: 6, padding: 20, paddingBottom: 8 },
  progressStep: { flex: 1, height: 4, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.1)' },
  progressActive: { backgroundColor: colors.neon },
  progressDone: { backgroundColor: colors.neon2 },
  stepLabel: { fontFamily: 'Rajdhani_400Regular', fontSize: 12, color: colors.muted, textAlign: 'center', letterSpacing: 1, marginBottom: 16 },
  stepBox: { paddingHorizontal: 20 },
  stepTitle: { fontFamily: 'Orbitron_700Bold', fontSize: 18, color: colors.text, marginBottom: 6 },
  stepSub: { fontFamily: 'Rajdhani_400Regular', fontSize: 14, color: colors.muted, lineHeight: 20, marginBottom: 20 },
  choiceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  choiceCard: { width: '22%', minWidth: 70, aspectRatio: 1, borderRadius: 12, borderWidth: 1, borderColor: colors.glassBorder, backgroundColor: 'rgba(0,245,255,0.03)', alignItems: 'center', justifyContent: 'center', gap: 4 },
  choiceActive: { borderColor: colors.neon, backgroundColor: 'rgba(0,245,255,0.1)', borderWidth: 2 },
  choiceIcon: { fontSize: 22 },
  choiceLabel: { fontFamily: 'Orbitron_400Regular', fontSize: 8, color: colors.muted, letterSpacing: 1, textAlign: 'center' },
  choiceLabelActive: { color: colors.neon },
  fieldLabel: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.muted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, marginTop: 4 },
  input: { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: colors.glassBorder, borderRadius: 8, padding: 14, color: colors.text, fontFamily: 'Rajdhani_400Regular', fontSize: 15, marginBottom: 14 },
  dropdown: { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: colors.glassBorder, borderRadius: 8, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  dropdownValue: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: colors.text },
  dropdownPlaceholder: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: colors.muted },
  dropdownArrow: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.neon },
  dropdownList: { backgroundColor: colors.bg2, borderWidth: 1, borderColor: colors.glassBorder, borderRadius: 8, marginBottom: 14, overflow: 'hidden' },
  dropdownItem: { padding: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  dropdownItemActive: { backgroundColor: 'rgba(0,245,255,0.08)' },
  dropdownItemText: { fontFamily: 'Rajdhani_400Regular', fontSize: 15, color: colors.muted },
  summary: { backgroundColor: 'rgba(0,245,255,0.04)', borderWidth: 1, borderColor: 'rgba(0,245,255,0.12)', borderRadius: 12, padding: 16, marginBottom: 20 },
  summaryTitle: { fontFamily: 'Orbitron_700Bold', fontSize: 11, color: colors.neon, letterSpacing: 2, marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  summaryKey: { fontFamily: 'Rajdhani_400Regular', fontSize: 13, color: colors.muted, flex: 1 },
  summaryVal: { fontFamily: 'Rajdhani_600SemiBold', fontSize: 13, color: colors.text, flex: 1, textAlign: 'right' },
  navBtns: { flexDirection: 'row', gap: 12, padding: 20, paddingTop: 24 },
});
