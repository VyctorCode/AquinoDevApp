import React, { useCallback } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import {
  useFonts,
  Orbitron_400Regular,
  Orbitron_700Bold,
  Orbitron_900Black,
} from '@expo-google-fonts/orbitron';
import {
  Rajdhani_400Regular,
  Rajdhani_600SemiBold,
  Rajdhani_700Bold,
} from '@expo-google-fonts/rajdhani';

import HomeScreen from './src/screens/HomeScreen';
import DesignsScreen from './src/screens/DesignsScreen';
import SistemasScreen from './src/screens/SistemasScreen';
import PedidoScreen from './src/screens/PedidoScreen';
import ContatoScreen from './src/screens/ContatoScreen';
import { colors } from './src/styles/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabIcon({ icon, label, focused }) {
  return (
    <View style={{ alignItems: 'center', gap: 3 }}>
      <Text style={{ fontSize: focused ? 22 : 20, opacity: focused ? 1 : 0.5 }}>{icon}</Text>
      <Text style={{
        fontFamily: 'Orbitron_400Regular',
        fontSize: 8,
        color: focused ? colors.neon : colors.muted,
        letterSpacing: 1,
      }}>{label}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(6,13,26,0.97)',
          borderTopColor: 'rgba(0,245,255,0.15)',
          borderTopWidth: 1,
          height: 75,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="🏠" label="Início" focused={focused} /> }}
      />
      <Tab.Screen
        name="Designs"
        component={DesignsScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="🎨" label="Designs" focused={focused} /> }}
      />
      <Tab.Screen
        name="Sistemas"
        component={SistemasScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="⚙️" label="Sistemas" focused={focused} /> }}
      />
      <Tab.Screen
        name="Pedido"
        component={PedidoScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="🚀" label="Pedido" focused={focused} /> }}
      />
      <Tab.Screen
        name="Contato"
        component={ContatoScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon icon="💬" label="Contato" focused={focused} /> }}
      />
    </Tab.Navigator>
  );
}

// SPLASH LOADING
function SplashScreen() {
  return (
    <LinearGradient colors={['#020408', '#060d1a', '#020408']} style={splash.container}>
      <Text style={splash.logo}>AQUINO<Text style={{ color: colors.neon }}>DEV</Text></Text>
      <Text style={splash.sub}>Carregando...</Text>
    </LinearGradient>
  );
}

const splash = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { fontFamily: 'Orbitron_900Black', fontSize: 36, color: colors.text, letterSpacing: 6 },
  sub: { fontFamily: 'Orbitron_400Regular', fontSize: 10, color: colors.muted, marginTop: 16, letterSpacing: 4 },
});

export default function App() {
  const [fontsLoaded] = useFonts({
    Orbitron_400Regular,
    Orbitron_700Bold,
    Orbitron_900Black,
    Rajdhani_400Regular,
    Rajdhani_600SemiBold,
    Rajdhani_700Bold,
  });

  if (!fontsLoaded) return <SplashScreen />;

  return (
    <NavigationContainer
      theme={{
        dark: true,
        colors: {
          primary: colors.neon,
          background: colors.bg,
          card: colors.bg2,
          text: colors.text,
          border: colors.glassBorder,
          notification: colors.neon3,
        },
      }}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
