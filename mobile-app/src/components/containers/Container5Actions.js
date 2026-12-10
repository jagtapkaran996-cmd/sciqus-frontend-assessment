import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CONTAINER_5_ACTIONS } from '../../data/contentData';
import { COLORS, GRADIENTS, RADII, resolveFont, SPACING } from '../../theme/tokens';
import { Icon } from '../ui/Icon';

/**
 * Container 5: Interactive Action Center
 * Dual touch-friendly buttons (Explore Services & Contact Us) with live inline
 * feedback panels plus interactive modal sheets on press.
 */
export function Container5Actions({ fontsLoaded }) {
  const {
    headline,
    subtext,
    primaryButtonLabel,
    secondaryButtonLabel,
    services,
    contactInfo,
  } = CONTAINER_5_ACTIONS;

  const [activeModal, setActiveModal] = useState(null); // 'services' | 'contact' | null
  const [selectedServiceId, setSelectedServiceId] = useState(services[0].id);
  const [selectedTopic, setSelectedTopic] = useState(contactInfo.topics[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [lastFeedback, setLastFeedback] = useState(
    'Tap either action button below to explore Sciqus services or send a project inquiry.'
  );

  const selectedService =
    services.find((item) => item.id === selectedServiceId) ?? services[0];

  const handleOpenServices = () => {
    setLastFeedback(`Viewing service catalog: ${selectedService.title}`);
    setActiveModal('services');
  };

  const handleOpenContact = () => {
    setFormError('');
    setLastFeedback(`Preparing inquiry for ${contactInfo.email}`);
    setActiveModal('contact');
  };

  const handleSubmitContact = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    setFormError('');
    setLastFeedback(
      `Inquiry queued for "${selectedTopic}" from ${trimmedName} (${trimmedEmail}).`
    );
    setName('');
    setEmail('');
    setMessage('');
    setActiveModal(null);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.introBlock}>
        <Text
          style={[
            styles.headline,
            { fontFamily: resolveFont(fontsLoaded, 'displayBold') },
          ]}
        >
          {headline}
        </Text>
        <Text
          style={[
            styles.subtext,
            { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
          ]}
        >
          {subtext}
        </Text>
      </View>

      {/* Dual Touch-Friendly Action Buttons (>= 48pt height) */}
      <View style={styles.buttonsRow}>
        <Pressable
          onPress={handleOpenServices}
          accessibilityRole="button"
          accessibilityLabel={primaryButtonLabel}
          style={({ pressed }) => [
            styles.primaryBtnWrap,
            pressed && styles.btnPressed,
          ]}
        >
          <LinearGradient
            colors={GRADIENTS.primaryAction}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryBtn}
          >
            <Icon name="compass" size={18} color={COLORS.white} />
            <Text
              style={[
                styles.primaryBtnText,
                { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
              ]}
            >
              {primaryButtonLabel}
            </Text>
          </LinearGradient>
        </Pressable>

        <Pressable
          onPress={handleOpenContact}
          accessibilityRole="button"
          accessibilityLabel={secondaryButtonLabel}
          style={({ pressed }) => [
            styles.secondaryBtn,
            pressed && styles.secondaryBtnPressed,
          ]}
        >
          <Icon name="mail" size={18} color={COLORS.sciqus[700]} />
          <Text
            style={[
              styles.secondaryBtnText,
              { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
            ]}
          >
            {secondaryButtonLabel}
          </Text>
        </Pressable>
      </View>

      {/* Live Feedback Panel */}
      <View style={styles.feedbackPanel}>
        <View style={styles.feedbackDot} />
        <Text
          style={[
            styles.feedbackText,
            { fontFamily: resolveFont(fontsLoaded, 'sansMedium') },
          ]}
        >
          {lastFeedback}
        </Text>
      </View>

      {/* Modal 1: Explore Services */}
      <Modal
        visible={activeModal === 'services'}
        transparent
        animationType="slide"
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleGroup}>
                <Text
                  style={[
                    styles.modalOverline,
                    { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                  ]}
                >
                  Sciqus Capabilities
                </Text>
                <Text
                  style={[
                    styles.modalTitle,
                    { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
                  ]}
                >
                  Explore Services
                </Text>
              </View>

              <Pressable
                onPress={() => setActiveModal(null)}
                accessibilityRole="button"
                accessibilityLabel="Close services modal"
                style={styles.modalCloseBtn}
              >
                <Icon name="close" size={20} color={COLORS.slate[600]} />
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.modalList}
            >
              {services.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <Pressable
                    key={service.id}
                    onPress={() => {
                      setSelectedServiceId(service.id);
                      setLastFeedback(`Selected service: ${service.title}`);
                    }}
                    style={[
                      styles.serviceItem,
                      isSelected && styles.serviceItemSelected,
                    ]}
                  >
                    <View style={styles.serviceTopRow}>
                      <Text
                        style={[
                          styles.serviceTitle,
                          { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
                        ]}
                      >
                        {service.title}
                      </Text>
                      <View style={styles.serviceBadge}>
                        <Text
                          style={[
                            styles.serviceBadgeText,
                            { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                          ]}
                        >
                          {service.badge}
                        </Text>
                      </View>
                    </View>
                    <Text
                      style={[
                        styles.serviceSummary,
                        { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
                      ]}
                    >
                      {service.summary}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Pressable
              onPress={() => {
                setSelectedTopic(selectedService.title);
                setActiveModal('contact');
              }}
              style={({ pressed }) => [
                styles.modalCtaBtn,
                pressed && styles.btnPressed,
              ]}
            >
              <Text
                style={[
                  styles.modalCtaText,
                  { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
                ]}
              >
                Request Proposal for {selectedService.badge}
              </Text>
              <Icon name="arrowRight" size={17} color={COLORS.white} />
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Modal 2: Contact Us */}
      <Modal
        visible={activeModal === 'contact'}
        transparent
        animationType="slide"
        onRequestClose={() => setActiveModal(null)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleGroup}>
                <Text
                  style={[
                    styles.modalOverline,
                    { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                  ]}
                >
                  Connect with Sciqus
                </Text>
                <Text
                  style={[
                    styles.modalTitle,
                    { fontFamily: resolveFont(fontsLoaded, 'displayExtraBold') },
                  ]}
                >
                  Contact Us
                </Text>
              </View>

              <Pressable
                onPress={() => setActiveModal(null)}
                accessibilityRole="button"
                accessibilityLabel="Close contact modal"
                style={styles.modalCloseBtn}
              >
                <Icon name="close" size={20} color={COLORS.slate[600]} />
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.contactBody}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.contactMetaCard}>
                <View style={styles.contactMetaRow}>
                  <Icon name="mail" size={15} color={COLORS.sciqus[700]} />
                  <Text
                    style={[
                      styles.contactMetaText,
                      { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                    ]}
                  >
                    {contactInfo.email}
                  </Text>
                </View>
                <View style={styles.contactMetaRow}>
                  <Icon name="mapPin" size={15} color={COLORS.sciqus[700]} />
                  <Text
                    style={[
                      styles.contactMetaText,
                      { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
                    ]}
                  >
                    {contactInfo.office}
                  </Text>
                </View>
                <View style={styles.contactMetaRow}>
                  <Icon name="clock" size={15} color={COLORS.sciqus[700]} />
                  <Text
                    style={[
                      styles.contactMetaText,
                      { fontFamily: resolveFont(fontsLoaded, 'sansRegular') },
                    ]}
                  >
                    {contactInfo.responseTime}
                  </Text>
                </View>
              </View>

              <Text
                style={[
                  styles.fieldLabel,
                  { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                ]}
              >
                Topic
              </Text>
              <View style={styles.topicsWrap}>
                {contactInfo.topics.map((topic) => {
                  const isActive = selectedTopic === topic;
                  return (
                    <Pressable
                      key={topic}
                      onPress={() => setSelectedTopic(topic)}
                      style={[
                        styles.topicChip,
                        isActive && styles.topicChipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.topicChipText,
                          isActive && styles.topicChipTextActive,
                          {
                            fontFamily: resolveFont(fontsLoaded, 'sansSemiBold'),
                          },
                        ]}
                      >
                        {topic}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text
                style={[
                  styles.fieldLabel,
                  { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                ]}
              >
                Your Name
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g. Aarav Deshmukh"
                placeholderTextColor={COLORS.slate[400]}
                style={styles.input}
              />

              <Text
                style={[
                  styles.fieldLabel,
                  { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                ]}
              >
                Work Email
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@company.com"
                placeholderTextColor={COLORS.slate[400]}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />

              <Text
                style={[
                  styles.fieldLabel,
                  { fontFamily: resolveFont(fontsLoaded, 'sansSemiBold') },
                ]}
              >
                Project Notes (Optional)
              </Text>
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Tell us about your timeline or platform goals..."
                placeholderTextColor={COLORS.slate[400]}
                multiline
                numberOfLines={3}
                style={[styles.input, styles.textArea]}
              />

              {formError ? (
                <Text style={styles.errorText}>{formError}</Text>
              ) : null}

              <Pressable
                onPress={handleSubmitContact}
                style={({ pressed }) => [
                  styles.modalCtaBtn,
                  pressed && styles.btnPressed,
                ]}
              >
                <Text
                  style={[
                    styles.modalCtaText,
                    { fontFamily: resolveFont(fontsLoaded, 'sansBold') },
                  ]}
                >
                  Send Inquiry
                </Text>
                <Icon name="checkCircle" size={17} color={COLORS.white} />
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.md,
  },
  introBlock: {
    gap: 4,
  },
  headline: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.slate[900],
  },
  subtext: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.slate[600],
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryBtnWrap: {
    flex: 1,
    borderRadius: RADII.md,
    overflow: 'hidden',
  },
  primaryBtn: {
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
  },
  secondaryBtn: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    borderColor: COLORS.sciqus[300],
    backgroundColor: COLORS.sciqus[50],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryBtnPressed: {
    backgroundColor: COLORS.sciqus[100],
    transform: [{ scale: 0.98 }],
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.sciqus[800],
  },
  btnPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  feedbackPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
    backgroundColor: COLORS.sciqus[50],
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  feedbackDot: {
    width: 8,
    height: 8,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.sciqus[600],
  },
  feedbackText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.sciqus[900],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '86%',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.slate[100],
    paddingBottom: SPACING.md,
  },
  modalTitleGroup: {
    gap: 2,
  },
  modalOverline: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: COLORS.sciqus[700],
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.slate[900],
  },
  modalCloseBtn: {
    width: 44,
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.slate[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalList: {
    gap: 10,
    paddingBottom: SPACING.sm,
  },
  serviceItem: {
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.slate[50],
    padding: 14,
    gap: 6,
  },
  serviceItemSelected: {
    borderColor: COLORS.sciqus[600],
    backgroundColor: COLORS.sciqus[50],
  },
  serviceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  serviceTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.slate[900],
  },
  serviceBadge: {
    borderRadius: RADII.pill,
    backgroundColor: COLORS.sciqus[700],
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  serviceBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.white,
  },
  serviceSummary: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.slate[600],
  },
  modalCtaBtn: {
    minHeight: 48,
    borderRadius: RADII.md,
    backgroundColor: COLORS.sciqus[700],
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  modalCtaText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  contactBody: {
    gap: 10,
    paddingBottom: SPACING.md,
  },
  contactMetaCard: {
    borderRadius: RADII.md,
    backgroundColor: COLORS.sciqus[50],
    borderWidth: 1,
    borderColor: COLORS.sciqus[200],
    padding: SPACING.md,
    gap: 8,
  },
  contactMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactMetaText: {
    fontSize: 12,
    color: COLORS.sciqus[900],
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.slate[700],
    marginTop: 2,
  },
  topicsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  topicChip: {
    minHeight: 38,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.slate[50],
    justifyContent: 'center',
  },
  topicChipActive: {
    borderColor: COLORS.sciqus[700],
    backgroundColor: COLORS.sciqus[700],
  },
  topicChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.slate[700],
  },
  topicChipTextActive: {
    color: COLORS.white,
  },
  input: {
    minHeight: 46,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.slate[200],
    backgroundColor: COLORS.slate[50],
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.slate[900],
  },
  textArea: {
    minHeight: 82,
    textAlignVertical: 'top',
  },
  errorText: {
    fontSize: 12,
    color: '#dc2626',
    fontWeight: '600',
  },
});
