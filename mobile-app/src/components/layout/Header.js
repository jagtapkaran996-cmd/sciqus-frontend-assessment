import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BRAND_INFO, SIDEBAR_NAV_ITEMS } from '../../data/contentData';
import { COLORS, GRADIENTS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';

/**
 * Sticky top app bar matching `src/components/layout/Header.jsx`.
 * Features the 44x44pt hamburger menu trigger, Sciqus gradient badge,
 * brand title/tagline, and active section pill.
 */
export function Header({
  onOpenDrawer,
  onPressBrand,
  activeSectionId,
  fontsLoaded,
}) {
  const activeItem =
    SIDEBAR_NAV_ITEMS.find((item) => item.id === activeSectionId) ??
    SIDEBAR_NAV_ITEMS[0];

  return (
    <View style={styles.header}>
      <View style={styles.leftGroup}>
        <Pressable
          onPress={onOpenDrawer}
          accessibilityRole="button"
          accessibilityLabel="Open navigation menu"
          style={({ pressed }) => [
            styles.menuButton,
            pressed && styles.menuButtonPressed,
          ]}
        >
          <Icon name="menu" size={20} color={COLORS.slate[700]} />
        </Pressable>

        <Pressable
          onPress={onPressBrand}
          accessibilityRole="button"
          accessibilityLabel="Scroll to top"
          style={styles.brandRow}
        >
          <LinearGradient
            colors={GRADIENTS.brandBadge}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoBadge}
          >
            <Text
              style={[
                styles.logoLetter,
                { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
              ]}
            >
              S
            </Text>
          </LinearGradient>

          <View style={styles.brandTextWrap}>
            <Text
              numberOfLines={1}
              style={[
                styles.brandName,
                { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
              ]}
            >
              {BRAND_INFO.name}
            </Text>
            <Text
              numberOfLines={1}
              style={[
                styles.brandTagline,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {BRAND_INFO.tagline}
            </Text>
          </View>
        </Pressable>
      </View>

      <View style={styles.portalPill}>
        <View style={styles.activeDot} />
        <Text
          numberOfLines={1}
          style={[
            styles.portalText,
            { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
          ]}
        >
          {activeItem.badge} • {activeItem.shortLabel}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 64,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[200],
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
    minWidth: 0,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuButtonPressed: {
    backgroundColor: COLORS.sciqus[50],
    borderColor: COLORS.sciqus[300],
    transform: [{ scale: 0.96 }],
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 1,
    minWidth: 0,
  },
  logoBadge: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLetter: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
  },
  brandTextWrap: {
    minWidth: 0,
    flexShrink: 1,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.sciqus[800],
    letterSpacing: -0.3,
  },
  brandTagline: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    color: COLORS.slate[500],
  },
  portalPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.sciqus[50],
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
    borderRadius: RADII.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexShrink: 0,
  },
  activeDot: {
    width: 7,
    height: 7,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.sciqus[600],
  },
  portalText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.sciqus[800],
  },
});
