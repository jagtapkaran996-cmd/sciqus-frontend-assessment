import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SIDEBAR_NAV_ITEMS } from '../../data/contentData';
import { COLORS, RADII, resolveFont } from '../../theme/tokens';
import { Icon } from '../ui/Icon';

/**
 * Compact 6-item bottom navigation bar tailored for 360px–430px screens.
 * Gives single-tap smooth jump access to every container while keeping
 * touch targets >= 48pt tall.
 */
export function BottomTabBar({ activeSectionId, onNavigate, fontsLoaded }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 6) },
      ]}
    >
      <View style={styles.row}>
        {SIDEBAR_NAV_ITEMS.map((item) => {
          const isActive = activeSectionId === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => onNavigate(item.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`Jump to ${item.label}`}
              style={({ pressed }) => [
                styles.tab,
                isActive && styles.tabActive,
                pressed && !isActive && styles.tabPressed,
              ]}
            >
              <View
                style={[
                  styles.iconWrap,
                  isActive && styles.iconWrapActive,
                ]}
              >
                <Icon
                  name={item.icon}
                  size={16}
                  color={isActive ? COLORS.white : COLORS.slate[500]}
                />
              </View>
              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  isActive && styles.labelActive,
                  {
                    fontFamily: resolveFont(
                      fontsLoaded,
                      isActive ? 'sansBold' : 'sansMedium'
                    ),
                  },
                ]}
              >
                {item.shortLabel}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[200],
    paddingTop: 6,
    paddingHorizontal: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
  },
  tab: {
    flex: 1,
    minHeight: 48,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 2,
    gap: 3,
  },
  tabActive: {
    backgroundColor: COLORS.sciqus[50],
  },
  tabPressed: {
    backgroundColor: COLORS.slate[100],
  },
  iconWrap: {
    width: 28,
    height: 24,
    borderRadius: RADII.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: COLORS.sciqus[700],
  },
  label: {
    fontSize: 10,
    color: COLORS.slate[500],
  },
  labelActive: {
    color: COLORS.sciqus[800],
    fontWeight: '700',
  },
});
