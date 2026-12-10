import React, { useCallback, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';

import { Header } from './src/components/layout/Header';
import { NavigationDrawer } from './src/components/layout/NavigationDrawer';
import { BottomTabBar } from './src/components/layout/BottomTabBar';
import { ContainerCard } from './src/components/containers/ContainerCard';
import { Container1Carousel } from './src/components/containers/Container1Carousel';
import { Container2Info } from './src/components/containers/Container2Info';
import { Container3Slider } from './src/components/containers/Container3Slider';
import { Container4Standards } from './src/components/containers/Container4Standards';
import { Container5Actions } from './src/components/containers/Container5Actions';
import { Container6Stream } from './src/components/containers/Container6Stream';
import { BRAND_INFO, CONTAINER_SHELLS } from './src/data/contentData';
import { COLORS, resolveFont, SPACING } from './src/theme/tokens';

const CONTAINER_COMPONENTS = {
  'container-1': Container1Carousel,
  'container-2': Container2Info,
  'container-3': Container3Slider,
  'container-4': Container4Standards,
  'container-5': Container5Actions,
  'container-6': Container6Stream,
};

function MainScreen() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  const [activeSectionId, setActiveSectionId] = useState(CONTAINER_SHELLS[0].id);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const scrollViewRef = useRef(null);
  const sectionOffsetsRef = useRef({});
  const ignoreScrollSyncUntilRef = useRef(0);

  const handleNavigate = useCallback((sectionId) => {
    setActiveSectionId(sectionId);
    const targetY = sectionOffsetsRef.current[sectionId];
    if (scrollViewRef.current && typeof targetY === 'number') {
      ignoreScrollSyncUntilRef.current = Date.now() + 550;
      scrollViewRef.current.scrollTo({
        y: Math.max(0, targetY - 12),
        animated: true,
      });
    }
  }, []);

  const handleScroll = useCallback((event) => {
    if (Date.now() < ignoreScrollSyncUntilRef.current) return;
    const scrollY = event.nativeEvent.contentOffset.y + 84;

    let currentId = CONTAINER_SHELLS[0].id;
    for (const container of CONTAINER_SHELLS) {
      const y = sectionOffsetsRef.current[container.id];
      if (typeof y === 'number' && y <= scrollY) {
        currentId = container.id;
      }
    }

    setActiveSectionId((prev) => (prev === currentId ? prev : currentId));
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" backgroundColor={COLORS.white} />

      <Header
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onPressBrand={() => handleNavigate(CONTAINER_SHELLS[0].id)}
        activeSectionId={activeSectionId}
        fontsLoaded={fontsLoaded}
      />

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={80}
      >
        {/* Top Workspace Summary Banner matching web App.jsx */}
        <View style={styles.heroBanner}>
          <Text
            style={[
              styles.heroEyebrow,
              { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
            ]}
          >
            {BRAND_INFO.name} • {BRAND_INFO.tagline}
          </Text>
          <Text
            style={[
              styles.heroTitle,
              { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
            ]}
          >
            {BRAND_INFO.portalTitle}
          </Text>
          <Text
            style={[
              styles.heroSubtitle,
              { fontFamily: resolveFont(fontsLoaded, 'sansMedium') },
            ]}
          >
            Native Mobile Shell • 6 Structured Containers
          </Text>
        </View>

        {/* Single-Column Feed of All 6 Mandatory Containers */}
        <View style={styles.feedStack}>
          {CONTAINER_SHELLS.map((container) => {
            const ContainerContent = CONTAINER_COMPONENTS[container.id];
            return (
              <ContainerCard
                key={container.id}
                id={container.id}
                number={container.number}
                title={container.title}
                specType={container.specType}
                isActive={activeSectionId === container.id}
                fontsLoaded={fontsLoaded}
                onLayout={(event) => {
                  sectionOffsetsRef.current[container.id] =
                    event.nativeEvent.layout.y;
                }}
              >
                <ContainerContent fontsLoaded={fontsLoaded} />
              </ContainerCard>
            );
          })}
        </View>
      </ScrollView>

      <BottomTabBar
        activeSectionId={activeSectionId}
        onNavigate={handleNavigate}
        fontsLoaded={fontsLoaded}
      />

      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeSectionId={activeSectionId}
        onNavigate={handleNavigate}
        fontsLoaded={fontsLoaded}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollView: {
    flex: 1,
    backgroundColor: COLORS.slate[50],
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.lg,
  },
  heroBanner: {
    gap: 4,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    color: COLORS.sciqus[700],
  },
  heroTitle: {
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: COLORS.slate[900],
  },
  heroSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.slate[500],
  },
  feedStack: {
    gap: SPACING.lg,
  },
});
