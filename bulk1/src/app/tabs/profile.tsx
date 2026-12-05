import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState, type ComponentProps } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import {
  BulkShareColors,
  MaxContentWidth,
  Radii,
  Spacing,
  Typography,
} from '@/constants/theme';

type ProfileDetails = {
  fullName: string;
  email: string;
  phone: string;
};

type ProfileFieldProps = {
  autoCapitalize?: ComponentProps<typeof TextInput>['autoCapitalize'];
  keyboardType?: ComponentProps<typeof TextInput>['keyboardType'];
  label: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  value: string;
};

type ProfileActionRowProps = {
  description: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
};

const EMPTY_PROFILE: ProfileDetails = {
  fullName: '',
  email: '',
  phone: '',
};

export default function ProfileScreen() {
  const [profile, setProfile] = useState<ProfileDetails>(EMPTY_PROFILE);
  const [draftProfile, setDraftProfile] =
    useState<ProfileDetails>(EMPTY_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [formError, setFormError] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [logoutPromptVisible, setLogoutPromptVisible] = useState(false);

  const displayName = profile.fullName.trim() || 'BulkShare Demo Account';
  const initials = profile.fullName.trim()
    ? profile.fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
    : 'BS';

  const startEditing = () => {
    setDraftProfile(profile);
    setFormError('');
    setProfileSaved(false);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftProfile(profile);
    setFormError('');
    setProfileSaved(false);
    setIsEditing(false);
  };

  const saveProfile = () => {
    const fullName = draftProfile.fullName.trim();
    const email = draftProfile.email.trim().toLowerCase();
    const phone = draftProfile.phone.trim();

    if (fullName.length < 2) {
      setFormError('Enter your full name (at least 2 characters).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Enter a valid email address.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    const localPhone = phoneDigits.startsWith('234')
      ? phoneDigits.slice(3)
      : phoneDigits.startsWith('0')
        ? phoneDigits.slice(1)
        : phoneDigits;

    if (!/^[789]\d{9}$/.test(localPhone)) {
      setFormError(
        'Enter a valid Nigerian mobile number: 10 digits after +234.',
      );
      return;
    }

    setProfile({ fullName, email, phone });
    setDraftProfile({ fullName, email, phone });
    setFormError('');
    setProfileSaved(true);
    setIsEditing(false);
  };

  const showUnavailable = (feature: string) => {
    Alert.alert(
      `${feature} unavailable`,
      `${feature} is not connected in this demo.`,
    );
  };

  const confirmDemoLogout = () => {
    setLogoutPromptVisible(false);
    setProfile(EMPTY_PROFILE);
    setDraftProfile(EMPTY_PROFILE);
    setIsEditing(false);
    setProfileSaved(false);
    setNotificationsEnabled(false);
    router.replace('/welcomepage');
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageHeading}>
          <Text style={styles.pageTitle}>My Profile</Text>
          <Text style={styles.pageSubtitle}>
            Manage your account details and preferences.
          </Text>
        </View>

        <AppCard style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.profileIdentity}>
              <Text style={styles.displayName}>{displayName}</Text>
              <Text style={styles.demoLabel}>Demo profile · no account connected</Text>
              <Text style={styles.profileContact}>
                {profile.email || 'Email not provided'}
              </Text>
              <Text style={styles.profileContact}>
                {profile.phone || 'Phone number not provided'}
              </Text>
            </View>
          </View>
          {!isEditing ? (
            <AppButton
              accessibilityLabel="Edit profile details"
              label="Edit Profile"
              onPress={startEditing}
              style={styles.editButton}
              variant="outline"
            />
          ) : null}
        </AppCard>

        <AppCard style={styles.sectionCard}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Account Information</Text>
            <Text style={styles.sectionDescription}>
              {isEditing
                ? 'Changes stay in this demo screen only.'
                : 'No personal details are connected to an account.'}
            </Text>
          </View>

          {isEditing ? (
            <>
              <ProfileField
                autoCapitalize="words"
                label="Full name"
                onChangeText={(fullName) =>
                  setDraftProfile((current) => ({ ...current, fullName }))
                }
                placeholder="Enter your full name"
                value={draftProfile.fullName}
              />
              <ProfileField
                autoCapitalize="none"
                keyboardType="email-address"
                label="Email address"
                onChangeText={(email) =>
                  setDraftProfile((current) => ({ ...current, email }))
                }
                placeholder="name@example.com"
                value={draftProfile.email}
              />
              <ProfileField
                keyboardType="phone-pad"
                label="Phone number"
                onChangeText={(phone) =>
                  setDraftProfile((current) => ({ ...current, phone }))
                }
                placeholder="+234 801 234 5678"
                value={draftProfile.phone}
              />
              {formError ? (
                <Text accessibilityLiveRegion="polite" style={styles.formError}>
                  {formError}
                </Text>
              ) : null}
              <View style={styles.formActions}>
                <AppButton
                  label="Cancel"
                  onPress={cancelEditing}
                  style={styles.formAction}
                  variant="outline"
                />
                <AppButton
                  label="Save Profile"
                  onPress={saveProfile}
                  style={styles.formAction}
                  variant="primary"
                />
              </View>
            </>
          ) : (
            <>
              <ProfileValue label="Full name" value={profile.fullName || 'Not provided'} />
              <ProfileValue
                label="Email address"
                value={profile.email || 'Not provided'}
              />
              <ProfileValue
                label="Phone number"
                value={profile.phone || 'Not provided'}
              />
              {profileSaved ? (
                <Text
                  accessibilityLiveRegion="polite"
                  style={styles.successMessage}
                >
                  Profile updated for this demo only. It was not saved to an
                  account or backend.
                </Text>
              ) : null}
            </>
          )}
        </AppCard>

        <AppCard style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>My Account</Text>
          <ProfileActionRow
            description="Review your sample and recent orders"
            icon="receipt-outline"
            label="My Orders"
            onPress={() => router.push('/tabs/orders')}
          />
          <ProfileActionRow
            description="Not connected in this demo"
            icon="location-outline"
            label="My Addresses"
            onPress={() => showUnavailable('My Addresses')}
          />
          <ProfileActionRow
            description="Not connected in this demo"
            icon="card-outline"
            label="Payment Information"
            onPress={() => showUnavailable('Payment Information')}
          />
          <ProfileActionRow
            description="Browse fictional seller profiles for this demo"
            icon="storefront-outline"
            label="Verified Sellers"
            onPress={() => router.push('/verified-sellers')}
            last
          />
        </AppCard>

        <AppCard style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.notificationRow}>
            <View style={styles.actionIcon}>
              <Ionicons
                name="notifications-outline"
                size={21}
                color={BulkShareColors.forest}
              />
            </View>
            <View style={styles.actionCopy}>
              <Text style={styles.actionLabel}>Notifications</Text>
              <Text style={styles.actionDescription}>
                Preference only · no notification service connected
              </Text>
            </View>
            <Pressable
              accessibilityRole="switch"
              accessibilityLabel="Notifications preference"
              accessibilityState={{ checked: notificationsEnabled }}
              onPress={() =>
                setNotificationsEnabled((enabled) => !enabled)
              }
              style={[
                styles.switchTrack,
                notificationsEnabled && styles.switchTrackEnabled,
              ]}
            >
              <View
                style={[
                  styles.switchThumb,
                  notificationsEnabled && styles.switchThumbEnabled,
                ]}
              />
            </Pressable>
          </View>
          <ProfileActionRow
            description="Support services are not configured"
            icon="help-circle-outline"
            label="Help and Support"
            onPress={() => showUnavailable('Help and Support')}
          />
          <ProfileActionRow
            description="No policy document is configured"
            icon="shield-checkmark-outline"
            label="Privacy Policy"
            onPress={() => showUnavailable('Privacy Policy')}
          />
          <ProfileActionRow
            description="No terms document is configured"
            icon="document-text-outline"
            label="Terms and Conditions"
            onPress={() => showUnavailable('Terms and Conditions')}
          />
          <ProfileActionRow
            description="About this BulkShare demo"
            icon="information-circle-outline"
            label="About BulkShare"
            onPress={() =>
              Alert.alert(
                'About BulkShare',
                'BulkShare is a foodstuff group-buying and sharing platform. This app is a frontend demonstration and is not connected to an account backend.',
              )
            }
            last
          />
        </AppCard>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Log Out of Demo"
          onPress={() => setLogoutPromptVisible(true)}
          style={styles.logoutButton}
        >
          <Ionicons
            name="log-out-outline"
            size={21}
            color={BulkShareColors.orangeDark}
          />
          <Text style={styles.logoutLabel}>Log Out</Text>
          <Text style={styles.logoutDemoLabel}>Demo action</Text>
        </Pressable>
        <Text style={styles.footerDisclaimer}>
          This app currently has no authenticated user session. Logging out returns
          to the Welcome screen for demonstration.
        </Text>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent
        visible={logoutPromptVisible}
        onRequestClose={() => setLogoutPromptVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <AppCard style={styles.confirmDialog}>
            <View style={styles.confirmIcon}>
              <Ionicons
                name="log-out-outline"
                size={25}
                color={BulkShareColors.orangeDark}
              />
            </View>
            <Text style={styles.confirmTitle}>Log Out of the Demo?</Text>
            <Text style={styles.confirmMessage}>
              No authenticated session exists. Continuing will return you to
              the Welcome screen.
            </Text>
            <View style={styles.formActions}>
              <AppButton
                label="Cancel"
                onPress={() => setLogoutPromptVisible(false)}
                style={styles.formAction}
                variant="outline"
              />
              <AppButton
                label="Log Out"
                onPress={confirmDemoLogout}
                style={styles.formAction}
                variant="primary"
              />
            </View>
          </AppCard>
        </View>
      </Modal>
    </View>
  );
}

function ProfileField({
  autoCapitalize = 'none',
  keyboardType = 'default',
  label,
  onChangeText,
  placeholder,
  value,
}: ProfileFieldProps) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={BulkShareColors.muted}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

function ProfileValue({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.valueRow}>
      <Text style={styles.valueLabel}>{label}</Text>
      <Text style={styles.valueText}>{value}</Text>
    </View>
  );
}

function ProfileActionRow({
  description,
  icon,
  label,
  onPress,
  last = false,
}: ProfileActionRowProps & { last?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.actionRow, last && styles.actionRowLast]}
    >
      <View style={styles.actionIcon}>
        <Ionicons name={icon} size={21} color={BulkShareColors.forest} />
      </View>
      <View style={styles.actionCopy}>
        <Text style={styles.actionLabel}>{label}</Text>
        <Text style={styles.actionDescription}>{description}</Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={18}
        color={BulkShareColors.muted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BulkShareColors.cream,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.five,
  },
  pageHeading: {
    marginBottom: Spacing.three,
  },
  pageTitle: {
    color: BulkShareColors.forest,
    fontSize: Typography.title,
    lineHeight: 34,
    fontWeight: Typography.weightBold,
  },
  pageSubtitle: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
  },
  profileCard: {
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.three,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.sage,
  },
  avatarText: {
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  profileIdentity: {
    flex: 1,
    minWidth: 0,
  },
  displayName: {
    color: BulkShareColors.text,
    fontSize: Typography.heading,
    lineHeight: 27,
    fontWeight: Typography.weightBold,
  },
  demoLabel: {
    marginTop: Spacing.half,
    color: BulkShareColors.orangeDark,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  profileContact: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  editButton: {
    marginTop: Spacing.three,
  },
  sectionCard: {
    marginTop: Spacing.three,
  },
  sectionHeading: {
    marginBottom: Spacing.two,
  },
  sectionTitle: {
    color: BulkShareColors.forest,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  sectionDescription: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  fieldGroup: {
    marginTop: Spacing.two,
  },
  fieldLabel: {
    marginBottom: Spacing.one,
    color: BulkShareColors.text,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
  input: {
    minHeight: 48,
    paddingHorizontal: Spacing.two,
    borderWidth: 1,
    borderColor: BulkShareColors.border,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.surface,
    color: BulkShareColors.text,
    fontSize: Typography.label,
  },
  formError: {
    marginTop: Spacing.two,
    color: BulkShareColors.orangeDark,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  successMessage: {
    marginTop: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  formActions: {
    flexDirection: 'row',
    marginTop: Spacing.three,
    gap: Spacing.two,
  },
  formAction: {
    flex: 1,
  },
  valueRow: {
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
  },
  valueLabel: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  valueText: {
    marginTop: Spacing.one,
    color: BulkShareColors.text,
    fontSize: Typography.label,
    fontWeight: Typography.weightMedium,
  },
  actionRow: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
  },
  actionRowLast: {
    borderBottomWidth: 0,
  },
  notificationRow: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
  },
  actionIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  actionCopy: {
    flex: 1,
    minWidth: 0,
  },
  actionLabel: {
    color: BulkShareColors.text,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
  actionDescription: {
    marginTop: Spacing.half,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  switchTrack: {
    width: 48,
    height: 28,
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.border,
  },
  switchTrackEnabled: {
    backgroundColor: BulkShareColors.forest,
  },
  switchThumb: {
    width: 22,
    height: 22,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.white,
  },
  switchThumbEnabled: {
    alignSelf: 'flex-end',
  },
  logoutButton: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.three,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: BulkShareColors.orange,
    borderRadius: Radii.large,
    backgroundColor: BulkShareColors.warning,
  },
  logoutLabel: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.orangeDark,
    fontSize: Typography.label,
    fontWeight: Typography.weightBold,
  },
  logoutDemoLabel: {
    color: BulkShareColors.orangeDark,
    fontSize: Typography.caption,
  },
  footerDisclaimer: {
    marginTop: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 18,
    textAlign: 'center',
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.screen,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  confirmDialog: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    padding: Spacing.four,
  },
  confirmIcon: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.warning,
  },
  confirmTitle: {
    marginTop: Spacing.two,
    color: BulkShareColors.text,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
    textAlign: 'center',
  },
  confirmMessage: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
    textAlign: 'center',
  },
});
