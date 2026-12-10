import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CONTAINER_3_GALLERY } from '../../data/contentData';
import { COLORS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';
import { SlideArtwork } from '../ui/SlideArtwork';

/**
 * Container 3: Solution Gallery Slider
 * Interactive touch-swipeable slider with Previous/Next arrow buttons,
 * slide counter (1 / 4), and detailed captions.
 */
export function Container3Slider({ fontsLoaded }) {
  const totalSlides = CONTAINER_3_GALLERY.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const scrollRef = useRef(null);

  const goToSlide = useCallback(
    (targetIndex, animated = true) => {
      const normalized = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
      if (scrollRef.current && viewportWidth > 0) {
        scrollRef.current.scrollTo({
          x: normalized * viewportWidth,
          y: 0,
          animated,
        });
      }
    },
    [totalSlides, viewportWidth]
  );

  useEffect(() => {
    if (scrollRef.current && viewportWidth > 0) {
      scrollRef.current.scrollTo({
        x: activeIndex * viewportWidth,
        y: 0,
        animated: false,
      });
    }
  }, [viewportWidth]);

  const handleMomentumScrollEnd = (event) => {
    if (viewportWidth <= 0) return;
    const nearest = Math.round(event.nativeEvent.contentOffset.x / viewportWidth);
    if (nearest >= 0 && nearest < totalSlides) {
      setActiveIndex(nearest);
    }
  };

  const activeItem = CONTAINER_3_GALLERY[activeIndex];
  const visualHeight = viewportWidth > 0 ? Math.min(200, Math.round(viewportWidth * 0.54)) : 180;

  return (
    <View style={styles.wrapper}>
      {/* Swipeable Gallery Viewport */}
      <View
        style={styles.viewport}
        onLayout={(e) => setViewportWidth(Math.floor(e.nativeEvent.layout.width))}
      >
        <View style={styles.topRow} pointerEvents="none">
          <View style={styles.tagPill}>
            <Text
              style={[
                styles.tagText,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {activeItem.tag}
            </Text>
          </View>
          <View style={styles.metricPill}>
            <Text
              style={[
                styles.metricText,
                { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
              ]}
            >
              {activeItem.metric}
            </Text>
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          scrollEventThrottle={16}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          accessibilityLabel="Solution gallery slider"
        >
          {CONTAINER_3_GALLERY.map((slide) => (
            <View
              key={slide.id}
              style={{
                width: viewportWidth > 0 ? viewportWidth : 300,
                height: visualHeight,
              }}
            >
              <SlideArtwork
                visualKey={slide.visualKey}
                width="100%"
                height="100%"
              />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Navigation Bar: Previous / 1 / 4 Counter / Next */}
      <View style={styles.navControlsRow}>
        <Pressable
          onPress={() => goToSlide(activeIndex - 1)}
          accessibilityRole="button"
          accessibilityLabel="Previous solution"
          style={({ pressed }) => [
            styles.navButton,
            pressed && styles.navButtonPressed,
          ]}
        >
          <Icon name="chevronLeft" size={18} color={COLORS.sciqus[700]} />
          <Text
            style={[
              styles.navButtonText,
              { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
            ]}
          >
            Prev
          </Text>
        </Pressable>

        <View style={styles.counterBadge}>
          <Text
            style={[
              styles.counterText,
              { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
            ]}
          >
            {activeIndex + 1} / {totalSlides}
          </Text>
        </View>

        <Pressable
          onPress={() => goToSlide(activeIndex + 1)}
          accessibilityRole="button"
          accessibilityLabel="Next solution"
          style={({ pressed }) => [
            styles.navButton,
            pressed && styles.navButtonPressed,
          ]}
        >
          <Text
            style={[
              styles.navButtonText,
              { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
            ]}
          >
            Next
          </Text>
          <Icon name="chevronRight" size={18} color={COLORS.sciqus[700]} />
        </Pressable>
      </View>

      {/* Active Solution Caption */}
      <View style={styles.captionCard}>
        <Text
          style={[
            styles.captionTitle,
            { fontFamily: resolveFont(fontsLoaded, 'displayBold') },
          ]}
        >
          {activeItem.title}
        </Text>
        <Text
          style={[
            styles.captionBody,
            { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
          ]}
        >
          {activeItem.caption}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.md,
  },
  viewport: {
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.sciqus[950],
    overflow: 'hidden',
    position: 'relative',
  },
  topRow: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  tagPill: {
    backgroundColor: COLORS.overlayDark,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.white,
  },
  metricPill: {
    backgroundColor: 'rgba(91, 29, 110, 0.88)',
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.sciqus[300],
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  metricText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.sciqus[50],
  },
  navControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  navButton: {
    minHeight: 44,
    minWidth: 88,
    paddingHorizontal: 14,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
    backgroundColor: COLORS.sciqus[50],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navButtonPressed: {
    backgroundColor: COLORS.sciqus[100],
    transform: [{ scale: 0.97 }],
  },
  navButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.sciqus[800],
  },
  counterBadge: {
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.slate[100],
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.slate[800],
  },
  captionCard: {
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[100],
    backgroundColor: COLORS.slate[50],
    padding: 14,
    gap: 4,
  },
  captionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.slate[900],
  },
  captionBody: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.slate[600],
  },
});
