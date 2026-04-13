# 🚀 AquinoDev App

App mobile completo para Android e iOS feito com React Native + Expo.

## 📁 Estrutura
```
AquinoDevApp/
├── App.js                          # Navegação principal
├── package.json                    # Dependências
├── app.json                        # Config do Expo
├── babel.config.js                 # Config Babel
└── src/
    ├── screens/
    │   ├── HomeScreen.js           # Tela inicial
    │   ├── DesignsScreen.js        # Galeria de designs
    │   ├── SistemasScreen.js       # Seletor de sistemas
    │   ├── PedidoScreen.js         # Wizard de pedido (4 passos)
    │   └── ContatoScreen.js        # Contato e formulário
    ├── components/
    │   ├── NeonButton.js           # Botão com gradiente neon
    │   ├── GlassCard.js            # Card com efeito glass
    │   └── SectionHeader.js        # Cabeçalho de seção
    └── styles/
        ├── colors.js               # Paleta de cores
        └── typography.js           # Estilos de texto
```

## ⚡ Como rodar

### 1. Instale as dependências
```bash
cd AquinoDevApp
npm install
```

### 2. Inicie o app
```bash
npx expo start
```

### 3. Abra no celular
- Baixe o app **Expo Go** na Play Store / App Store
- Escaneie o QR code que aparece no terminal

## 📦 Gerar APK (Android)

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android
```

## 🍎 Gerar IPA (iOS)
```bash
eas build --platform ios
```

## 📱 Telas do App
- **🏠 Início** — Hero animado, serviços e depoimentos
- **🎨 Designs** — 9 estilos prontos com filtros
- **⚙️ Sistemas** — Seletor interativo de sistemas
- **🚀 Pedido** — Wizard de 4 passos que envia pro WhatsApp
- **💬 Contato** — Formulário e canais de atendimento

## 🔑 WhatsApp configurado
Número: (34) 99927-9983
