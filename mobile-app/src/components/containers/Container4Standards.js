import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CONTAINER_4_STANDARDS } from '../../data/contentData';
import { COLORS, GRADIENTS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';
import { SlideArtwork } from '../ui/SlideArtwork';

/**
 * Container 4: Engineering Standards
 * Styled gradient/accent card showcasing the static architecture visual
 * and all 5 Sciqus engineering principles clearly.
 */
export function Container4Standards({ fontsLoaded }) {
  const { eyebrow, heading, description, principles } = CONTAINER_4_STANDARDS;

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={GRADIENTS.standardsCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientCard}
      >
        <View style={styles.topHeader}>
          <View style={styles.eyebrowRow}>
            <Icon name="shieldCheck" size={15} color={COLORS.sciqus[200]} />
            <Text
              style={[
                styles.eyebrowText,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {eyebrow}
            </Text>
          </View>

          <Text
            style={[
              styles.heading,
              { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
            ]}
          >
            {heading}
          </Text>

          <Text
            style={[
              styles.description,
              { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
            ]}
          >
            {description}
          </Text>
        </View>

        {/* Static Architectural Graphic */}
        <View style={styles.blueprintFrame}>
          <SlideArtwork visualKey="standardsBlueprint" width="100%" height={96} />
        </View>

        {/* All 5 Engineering Principles */}
        <View style={styles.principlesList}>
          {principles.map((principle) => (
            <View key={principle.number} style={styles.principleRow}>
              <View style={styles.principleNumBox}>
                <Text
                  style={[
                    styles.principleNumText,
                    { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
                  ]}
                >
                  {principle.number}
                </Text>
              </View>

              <View style={styles.principleContent}>
                <Text
                  style={[
                    styles.principleTitle,
                    { fontFamily: resolveFont(fontsLoaded, 'displayBold') },
                  ]}
                >
                  {principle.title}
                </Text>
                <Text
                  style={[
                    styles.principleDesc,
                    { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
                  ]}
                >
                  {principle.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: RADII.lg,
    overflow: 'hidden',
  },
  gradientCard: {
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  topHeader: {
    gap: 6,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  eyebrowText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    color: COLORS.sciqus[200],
  },
  heading: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 25,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.sciqus[100],
  },
  blueprintFrame: {
    borderRadius: RADII.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  principlesList: {
    gap: 10,
  },
  principleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: RADII.md,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(233, 204, 243, 0.18)',
    padding: SPACING.md,
  },
  principleNumBox: {
    width: 32,
    height: 32,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.sciqus[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  principleNumText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },
  principleContent: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  principleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  principleDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.sciqus[100],
  },
});
