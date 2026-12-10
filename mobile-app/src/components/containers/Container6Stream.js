import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CONTAINER_6_STREAM } from '../../data/contentData';
import { COLORS, GRADIENTS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';

const STREAM_AUTOPLAY_MS = 3800;

/**
 * Container 6: Dynamic Product Stream
 * Category tabs, interactive horizontal slider with autoplay,
 * Play/Pause toggle button, pagination dots, and Animated transitions.
 */
export function Container6Stream({ fontsLoaded }) {
  const { categories, items } = CONTAINER_6_STREAM;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);

  const scrollRef = useRef(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const totalItems = filteredItems.length;

  const triggerCardPulse = useCallback(() => {
    pulseAnim.setValue(0.96);
    Animated.spring(pulseAnim, {
      toValue: 1,
      friction: 7,
      tension: 90,
      useNativeDriver: true,
    }).start();
  }, [pulseAnim]);

  const scrollToItem = useCallback(
    (targetIndex, animated = true) => {
      if (totalItems === 0) return;
      const normalized = ((targetIndex % totalItems) + totalItems) % totalItems;
      setActiveIndex(normalized);
      if (scrollRef.current && viewportWidth > 0) {
        scrollRef.current.scrollTo({
          x: normalized * viewportWidth,
          y: 0,
          animated,
        });
      }
      triggerCardPulse();
    },
    [totalItems, viewportWidth, triggerCardPulse]
  );

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ x: 0, y: 0, animated: false });
    }
    triggerCardPulse();
  };

  useEffect(() => {
    if (isPaused || isDragging || viewportWidth === 0 || totalItems <= 1) return;

    const timerId = setInterval(() => {
      scrollToItem(activeIndex + 1, true);
    }, STREAM_AUTOPLAY_MS);

    return () => clearInterval(timerId);
  }, [activeIndex, isPaused, isDragging, viewportWidth, totalItems, scrollToItem]);

  const handleMomentumScrollEnd = (event) => {
    setIsDragging(false);
    if (viewportWidth <= 0) return;
    const nearest = Math.round(event.nativeEvent.contentOffset.x / viewportWidth);
    if (nearest >= 0 && nearest < totalItems) {
      setActiveIndex(nearest);
    }
  };

  return (
    <View style={styles.wrapper}>
      {/* Category Filter Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsRow}
      >
        {categories.map((cat) => {
          const isActive = cat.id === selectedCategory;
          return (
            <Pressable
              key={cat.id}
              onPress={() => handleCategoryChange(cat.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              style={({ pressed }) => [
                styles.tabChip,
                isActive && styles.tabChipActive,
                pressed && !isActive && styles.tabChipPressed,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  isActive && styles.tabTextActive,
                  { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                ]}
              >
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Interactive Horizontal Stream Slider */}
      <View
        style={styles.sliderViewport}
        onLayout={(e) => setViewportWidth(Math.floor(e.nativeEvent.layout.width))}
      >
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          scrollEventThrottle={16}
          onScrollBeginDrag={() => setIsDragging(true)}
          onMomentumScrollEnd={handleMomentumScrollEnd}
        >
          {filteredItems.map((item) => (
            <View
              key={item.id}
              style={{
                width: viewportWidth > 0 ? viewportWidth : 300,
              }}
            >
              <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                <LinearGradient
                  colors={GRADIENTS.standardsCard}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.streamCard}
                >
                  <View style={styles.cardTopRow}>
                    <View style={styles.liveBadge}>
                      <View style={styles.liveDot} />
                      <Text
                        style={[
                          styles.liveBadgeText,
                          { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
                        ]}
                      >
                        {item.badge}
                      </Text>
                    </View>

                    <View style={styles.categoryTag}>
                      <Text
                        style={[
                          styles.categoryTagText,
                          { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                        ]}
                      >
                        {item.categoryLabel}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[
                      styles.itemTitle,
                      { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
                    ]}
                  >
                    {item.title}
                  </Text>

                  <View style={styles.metricRow}>
                    <Icon name="zap" size={14} color={COLORS.sky[400]} />
                    <Text
                      style={[
                        styles.itemMetric,
                        { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
                      ]}
                    >
                      {item.metric}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.itemSummary,
                      { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
                    ]}
                  >
                    {item.summary}
                  </Text>

                  <View style={styles.highlightsRow}>
                    {item.highlights.map((chip) => (
                      <View key={chip} style={styles.highlightChip}>
                        <Text
                          style={[
                            styles.highlightChipText,
                            { fontFamily: resolveFont(fontsLoaded, 'sansMedium') },
                          ]}
                        >
                          {chip}
                        </Text>
                      </View>
                    ))}
                  </View>
                </LinearGradient>
              </Animated.View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Bottom Controls: Pagination Dots + Play/Pause Toggle */}
      <View style={styles.footerControls}>
        <View style={styles.dotsRow}>
          {filteredItems.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <Pressable
                key={item.id}
                onPress={() => scrollToItem(index)}
                accessibilityRole="button"
                accessibilityLabel={`Go to stream card ${index + 1}: ${item.title}`}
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
          onPress={() => setIsPaused((prev) => !prev)}
          accessibilityRole="button"
          accessibilityLabel={isPaused ? 'Play product stream' : 'Pause product stream'}
          style={({ pressed }) => [
            styles.toggleBtn,
            pressed && styles.toggleBtnPressed,
          ]}
        >
          <Icon
            name={isPaused ? 'play' : 'pause'}
            size={14}
            color={COLORS.sciqus[700]}
          />
          <Text
            style={[
              styles.toggleBtnText,
              { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
            ]}
          >
            {isPaused ? 'Play Stream' : 'Pause Stream'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.md,
  },
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  tabChip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.slate[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabChipActive: {
    borderColor: COLORS.sciqus[700],
    backgroundColor: COLORS.sciqus[700],
  },
  tabChipPressed: {
    backgroundColor: COLORS.sciqus[50],
    borderColor: COLORS.sciqus[300],
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.slate[600],
  },
  tabTextActive: {
    color: COLORS.white,
  },
  sliderViewport: {
    overflow: 'hidden',
    borderRadius: RADII.lg,
  },
  streamCard: {
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: 10,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: RADII.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.emerald[400],
  },
  liveBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: COLORS.white,
  },
  categoryTag: {
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(233, 204, 243, 0.3)',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.sciqus[100],
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 24,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  itemMetric: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.sky[400],
  },
  itemSummary: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.sciqus[100],
  },
  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  highlightChip: {
    borderRadius: RADII.sm,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  highlightChipText: {
    fontSize: 11,
    color: COLORS.white,
  },
  footerControls: {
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
    minWidth: 28,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    height: 8,
    borderRadius: RADII.pill,
  },
  dotActive: {
    width: 24,
    backgroundColor: COLORS.sciqus[700],
  },
  dotInactive: {
    width: 8,
    backgroundColor: COLORS.slate[300],
  },
  toggleBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
    backgroundColor: COLORS.sciqus[50],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  toggleBtnPressed: {
    backgroundColor: COLORS.sciqus[100],
  },
  toggleBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.sciqus[800],
  },
});
