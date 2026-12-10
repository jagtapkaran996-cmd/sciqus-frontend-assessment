import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CONTAINER_1_SLIDES } from '../../data/contentData';
import { COLORS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';
import { SlideArtwork } from '../ui/SlideArtwork';

const AUTOPLAY_INTERVAL_MS = 4500;

/**
 * Container 1: Featured Visual Showcase
 * Touch-swipeable horizontal carousel with autoplay, Previous/Next controls,
 * pagination dots, Play/Pause toggle, and slide captions matching `Container1Carousel.jsx`.
 */
export function Container1Carousel({ fontsLoaded }) {
  const totalSlides = CONTAINER_1_SLIDES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);

  const scrollRef = useRef(null);

  const scrollToSlide = useCallback(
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

  // Re-align scroll offset cleanly if container width changes
  useEffect(() => {
    if (scrollRef.current && viewportWidth > 0) {
      scrollRef.current.scrollTo({
        x: activeIndex * viewportWidth,
        y: 0,
        animated: false,
      });
    }
  }, [viewportWidth]);

  useEffect(() => {
    if (isUserPaused || isDragging || viewportWidth === 0) return;

    const timerId = setInterval(() => {
      scrollToSlide(activeIndex + 1, true);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timerId);
  }, [activeIndex, isUserPaused, isDragging, viewportWidth, scrollToSlide]);

  const handleMomentumScrollEnd = (event) => {
    setIsDragging(false);
    if (viewportWidth <= 0) return;
    const offsetX = event.nativeEvent.contentOffset.x;
    const nearest = Math.round(offsetX / viewportWidth);
    if (nearest >= 0 && nearest < totalSlides) {
      setActiveIndex(nearest);
    }
  };

  const activeSlide = CONTAINER_1_SLIDES[activeIndex];
  const slideHeight = viewportWidth > 0 ? Math.min(240, Math.round(viewportWidth * 0.62)) : 200;

  return (
    <View style={styles.wrapper}>
      {/* Visual Viewport */}
      <View
        style={styles.viewport}
        onLayout={(e) => setViewportWidth(Math.floor(e.nativeEvent.layout.width))}
      >
        {/* Top Overlay Badges */}
        <View style={styles.topOverlay} pointerEvents="none">
          <View style={styles.overlayBadge}>
            <Text
              style={[
                styles.overlayBadgeText,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {activeSlide.category}
            </Text>
          </View>
          <View style={styles.overlayBadge}>
            <Text
              style={[
                styles.overlayBadgeText,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(totalSlides).padStart(2, '0')}
            </Text>
          </View>
        </View>

        {/* Horizontal Swipeable Slides */}
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          scrollEventThrottle={16}
          onScrollBeginDrag={() => setIsDragging(true)}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          accessibilityLabel="Featured Sciqus showcases"
        >
          {CONTAINER_1_SLIDES.map((slide) => (
            <View
              key={slide.id}
              style={{
                width: viewportWidth > 0 ? viewportWidth : 300,
                height: slideHeight,
              }}
              accessibilityLabel={slide.alt}
            >
              <SlideArtwork
                visualKey={slide.visualKey}
                width="100%"
                height="100%"
              />
            </View>
          ))}
        </ScrollView>

        {/* Overlaid Previous / Next Arrow Controls (44x44pt touch target) */}
        <View style={styles.arrowsRow} pointerEvents="box-none">
          <Pressable
            onPress={() => scrollToSlide(activeIndex - 1)}
            accessibilityRole="button"
            accessibilityLabel="Previous slide"
            style={({ pressed }) => [
              styles.arrowButton,
              pressed && styles.arrowButtonPressed,
            ]}
          >
            <Icon name="chevronLeft" size={20} color={COLORS.white} />
          </Pressable>

          <Pressable
            onPress={() => scrollToSlide(activeIndex + 1)}
            accessibilityRole="button"
            accessibilityLabel="Next slide"
            style={({ pressed }) => [
              styles.arrowButton,
              pressed && styles.arrowButtonPressed,
            ]}
          >
            <Icon name="chevronRight" size={20} color={COLORS.white} />
          </Pressable>
        </View>
      </View>

      {/* Caption & Controls Box */}
      <View style={styles.captionBox}>
        <View style={styles.captionTextGroup}>
          <Text
            style={[
              styles.slideTitle,
              { fontFamily: resolveFont(fontsLoaded, 'displayBold') },
            ]}
          >
            {activeSlide.title}
          </Text>
          <Text
            style={[
              styles.slideCaption,
              { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
            ]}
          >
            {activeSlide.caption}
          </Text>
        </View>

        <View style={styles.controlsBar}>
          <View style={styles.dotsRow}>
            {CONTAINER_1_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <Pressable
                  key={slide.id}
                  onPress={() => scrollToSlide(index)}
                  accessibilityRole="button"
                  accessibilityLabel={`Go to slide ${index + 1}: ${slide.title}`}
                  accessibilityState={{ selected: isActive }}
                  style={styles.dotHitArea}
                >
                  <View
                    style={[
                      styles.dot,
                      isActive ? styles.dotActive : styles.dotInactive,
                    ]}
                  />
                </Pressable>
              );
            })}
          </View>

          <Pressable
            onPress={() => setIsUserPaused((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={isUserPaused ? 'Resume autoplay' : 'Pause autoplay'}
            accessibilityState={{ selected: isUserPaused }}
            style={({ pressed }) => [
              styles.playPauseButton,
              pressed && styles.playPauseButtonPressed,
            ]}
          >
            <Icon
              name={isUserPaused ? 'play' : 'pause'}
              size={14}
              color={COLORS.sciqus[700]}
            />
            <Text
              style={[
                styles.playPauseLabel,
                { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
              ]}
            >
              {isUserPaused ? 'Play' : 'Auto'}
            </Text>
          </Pressable>
        </View>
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
    backgroundColor: COLORS.slate[900],
    overflow: 'hidden',
    position: 'relative',
  },
  topOverlay: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overlayBadge: {
    backgroundColor: COLORS.overlayDark,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  overlayBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.white,
  },
  arrowsRow: {
    position: 'absolute',
    top: '50%',
    left: 10,
    right: 10,
    marginTop: -22,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrowButton: {
    width: 44,
    height: 44,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.overlayDark,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowButtonPressed: {
    backgroundColor: COLORS.sciqus[700],
    transform: [{ scale: 0.94 }],
  },
  captionBox: {
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[100],
    backgroundColor: COLORS.slate[50],
    padding: 14,
    gap: SPACING.md,
  },
  captionTextGroup: {
    gap: 4,
  },
  slideTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.slate[900],
  },
  slideCaption: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.slate[600],
  },
  controlsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotHitArea: {
    minWidth: 32,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    height: 9,
    borderRadius: RADII.pill,
  },
  dotActive: {
    width: 26,
    backgroundColor: COLORS.sciqus[700],
  },
  dotInactive: {
    width: 9,
    backgroundColor: COLORS.slate[300],
  },
  playPauseButton: {
    minHeight: 44,
    minWidth: 78,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  playPauseButtonPressed: {
    backgroundColor: COLORS.sciqus[50],
    borderColor: COLORS.sciqus[300],
  },
  playPauseLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.slate[700],
  },
});
