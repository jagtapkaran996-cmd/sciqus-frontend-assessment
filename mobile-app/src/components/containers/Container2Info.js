import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CONTAINER_2_OVERVIEW } from '../../data/contentData';
import { COLORS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';

/**
 * Container 2: Innovation Overview
 * Editorial overview card matching `src/components/containers/Container2Info.jsx`.
 */
export function Container2Info({ fontsLoaded }) {
  const { eyebrow, heading, summary, details, highlights, metrics } =
    CONTAINER_2_OVERVIEW;

  return (
    <View style={styles.wrapper}>
      <View style={styles.introSection}>
        <View style={styles.eyebrowPill}>
          <View style={styles.eyebrowDot} />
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
            styles.summary,
            { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
          ]}
        >
          {summary}
        </Text>

        <Text
          style={[
            styles.details,
            { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
          ]}
        >
          {details}
        </Text>
      </View>

      {/* Key Innovation Pillars */}
      <View style={styles.highlightsList}>
        {highlights.map((item) => (
          <View key={item.title} style={styles.highlightCard}>
            <View style={styles.highlightIconBox}>
              <Icon name={item.icon} size={16} color={COLORS.white} />
            </View>
            <View style={styles.highlightTextWrap}>
              <Text
                style={[
                  styles.highlightTitle,
                  { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
                ]}
              >
                {item.title}
              </Text>
              <Text
                style={[
                  styles.highlightDesc,
                  { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
                ]}
              >
                {item.description}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Summary Metrics Grid */}
      <View style={styles.metricsGrid}>
        {metrics.map((metric) => (
          <View key={metric.label} style={styles.metricTile}>
            <Text
              numberOfLines={1}
              style={[
                styles.metricLabel,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {metric.label}
            </Text>
            <Text
              numberOfLines={1}
              style={[
                styles.metricValue,
                { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
              ]}
            >
              {metric.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.lg,
  },
  introSection: {
    gap: 10,
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.sciqus[50],
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
    borderRadius: RADII.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.sciqus[700],
  },
  eyebrowText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    color: COLORS.sciqus[800],
  },
  heading: {
    fontSize: 19,
    fontWeight: '800',
    lineHeight: 26,
    color: COLORS.slate[900],
  },
  summary: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.slate[700],
  },
  details: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.slate[500],
  },
  highlightsList: {
    gap: 10,
  },
  highlightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[100],
    backgroundColor: COLORS.slate[50],
    padding: SPACING.md,
  },
  highlightIconBox: {
    width: 34,
    height: 34,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.sciqus[700],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  highlightTextWrap: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  highlightTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.slate[900],
  },
  highlightDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.slate[600],
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate[100],
    paddingTop: 14,
  },
  metricTile: {
    flex: 1,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.slate[50],
    borderWidth: 1,
    borderColor: COLORS.slate[100],
    paddingHorizontal: 6,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 3,
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: COLORS.slate[400],
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.sciqus[800],
  },
});
