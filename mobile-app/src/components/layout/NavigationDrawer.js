import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BRAND_INFO, SIDEBAR_NAV_ITEMS } from '../../data/contentData';
import { COLORS, GRADIENTS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';

const DRAWER_WIDTH = Math.min(312, Math.round(Dimensions.get('window').width * 0.84));

/**
 * Smooth Animated slide-out navigation drawer matching
 * `src/components/layout/MobileDrawer.jsx` and `SidebarNav.jsx`.
 */
export function NavigationDrawer({
  isOpen,
  onClose,
  activeSectionId,
  onNavigate,
  fontsLoaded,
}) {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(isOpen);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isOpen) {
      setModalVisible(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 240,
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: 1,
          duration: 240,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (modalVisible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -DRAWER_WIDTH,
          duration: 210,
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: 0,
          duration: 210,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          setModalVisible(false);
        }
      });
    }
  }, [isOpen, modalVisible, slideAnim, backdropAnim]);

  const handleSelect = (sectionId) => {
    onNavigate(sectionId);
    onClose();
  };

  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        <Animated.View style={[styles.backdrop, { opacity: backdropAnim }]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onClose}
            accessibilityLabel="Close navigation drawer"
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            {
              width: DRAWER_WIDTH,
              paddingTop: insets.top,
              paddingBottom: Math.max(insets.bottom, SPACING.lg),
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          {/* Drawer Header */}
          <View style={styles.sheetHeader}>
            <View style={styles.brandGroup}>
              <LinearGradient
                colors={GRADIENTS.brandBadge}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.logoBadge}
              >
                <Text
                  style={[
                    styles.logoText,
                    { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
                  ]}
                >
                  S
                </Text>
              </LinearGradient>
              <View>
                <Text
                  style={[
                    styles.brandName,
                    { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
                  ]}
                >
                  {BRAND_INFO.name}
                </Text>
                <Text
                  style={[
                    styles.brandTagline,
                    { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                  ]}
                >
                  {BRAND_INFO.tagline}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close navigation menu"
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.closeButtonPressed,
              ]}
            >
              <Icon name="close" size={20} color={COLORS.slate[600]} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scrollBody}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View>
              <Text
                style={[
                  styles.sectionOverline,
                  { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                ]}
              >
                Layout Sections
              </Text>

              <View style={styles.navList}>
                {SIDEBAR_NAV_ITEMS.map((item) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => handleSelect(item.id)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isActive }}
                      style={({ pressed }) => [
                        styles.navItem,
                        isActive && styles.navItemActive,
                        pressed && !isActive && styles.navItemPressed,
                      ]}
                    >
                      <View style={styles.navLeft}>
                        <View
                          style={[
                            styles.navIconBox,
                            isActive && styles.navIconBoxActive,
                          ]}
                        >
                          <Icon
                            name={item.icon}
                            size={17}
                            color={isActive ? COLORS.white : COLORS.slate[500]}
                          />
                        </View>
                        <Text
                          numberOfLines={1}
                          style={[
                            styles.navLabel,
                            isActive && styles.navLabelActive,
                            {
                              fontFamily: resolveFont(
                                fontsLoaded,
                                isActive ? 'sansSemiBold' : 'sansMedium'
                              ),
                            },
                          ]}
                        >
                          {item.label}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.badgePill,
                          isActive && styles.badgePillActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.badgeText,
                            isActive && styles.badgeTextActive,
                            {
                              fontFamily: resolveFont(fontsLoaded, 'sansSemiBold'),
                            },
                          ]}
                        >
                          {item.badge}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Bottom Assessment Card matching SidebarNav.jsx */}
            <LinearGradient
              colors={GRADIENTS.softBanner}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.infoBanner}
            >
              <View style={styles.infoBannerHeader}>
                <Icon name="sparkles" size={16} color={COLORS.sciqus[700]} />
                <Text
                  style={[
                    styles.infoBannerTitle,
                    { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                  ]}
                >
                  {BRAND_INFO.assessmentLabel}
                </Text>
              </View>
              <Text
                style={[
                  styles.infoBannerBody,
                  { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
                ]}
              >
                Native mobile experience replicating the Sciqus Innovation Hub
                web portal with unified plum branding and touch-first controls.
              </Text>
            </LinearGradient>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.backdrop,
  },
  sheet: {
    height: '100%',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 16,
  },
  sheetHeader: {
    height: 64,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[200],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
  brandName: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.sciqus[800],
  },
  brandTagline: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: COLORS.slate[500],
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.slate[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonPressed: {
    backgroundColor: COLORS.sciqus[50],
    borderColor: COLORS.sciqus[300],
  },
  scrollBody: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: SPACING.lg,
    gap: SPACING.xxl,
  },
  sectionOverline: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    color: COLORS.slate[400],
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  navList: {
    gap: 6,
  },
  navItem: {
    minHeight: 48,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navItemActive: {
    backgroundColor: COLORS.sciqus[50],
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
  },
  navItemPressed: {
    backgroundColor: COLORS.slate[100],
  },
  navLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    minWidth: 0,
  },
  navIconBox: {
    width: 32,
    height: 32,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.slate[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIconBoxActive: {
    backgroundColor: COLORS.sciqus[700],
  },
  navLabel: {
    fontSize: 14,
    color: COLORS.slate[600],
    flexShrink: 1,
  },
  navLabelActive: {
    color: COLORS.sciqus[800],
    fontWeight: '600',
  },
  badgePill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: COLORS.slate[100],
    marginLeft: SPACING.sm,
  },
  badgePillActive: {
    backgroundColor: COLORS.sciqus[700],
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.slate[500],
  },
  badgeTextActive: {
    color: COLORS.white,
  },
  infoBanner: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.sciqus[100],
    padding: SPACING.lg,
  },
  infoBannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoBannerTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.sciqus[800],
  },
  infoBannerBody: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.slate[600],
  },
});
