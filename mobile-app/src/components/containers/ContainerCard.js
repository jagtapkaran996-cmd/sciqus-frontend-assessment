import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADII, resolveFont, SHADOWS, SPACING } from '../../theme/tokens';

/**
 * Reusable accessible card container framing each of the six mandatory
 * assignment sections, matching `src/components/containers/ContainerCard.jsx`.
 */
export function ContainerCard({
  id,
  number,
  title,
  specType,
  isActive = false,
  onLayout,
  fontsLoaded,
  children,
}) {
  return (
    <View
      nativeID={id}
      onLayout={onLayout}
      style={[
        styles.card,
        SHADOWS.card,
        isActive && styles.cardActive,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.badgeRow}>
          <View style={styles.numberBadge}>
            <Text
              style={[
                styles.numberText,
                { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
              ]}
            >
              Container {number}
            </Text>
          </View>

          <View style={styles.specPill}>
            <Text
              numberOfLines={1}
              style={[
                styles.specText,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {specType}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.title,
            { fontFamily: resolveFont(fontsLoaded, 'displayBold') },
          ]}
        >
          {title}
        </Text>
      </View>

      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    overflow: 'hidden',
  },
  cardActive: {
    borderColor: COLORS.sciqus[300],
  },
  header: {
    backgroundColor: COLORS.slate[50],
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[100],
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
    gap: SPACING.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  numberBadge: {
    backgroundColor: COLORS.sciqus[700],
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  numberText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.4,
  },
  specPill: {
    backgroundColor: COLORS.sciqus[50],
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
    borderRadius: RADII.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    flexShrink: 1,
  },
  specText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.sciqus[800],
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.slate[900],
    lineHeight: 23,
  },
  body: {
    padding: SPACING.lg,
  },
});
