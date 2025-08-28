import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  User,
  Bell,
  Shield,
  Database,
  Download,
  Upload,
  Settings as SettingsIcon,
  LogOut,
  ChevronRight,
  Mail,
  Phone,
  Globe,
  CreditCard,
  Truck,
  HelpCircle,
} from "lucide-react-native";
import colors from "@/constants/colors";
import { useUserStore } from "@/store/user-store";
import { router } from "expo-router";

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  type: "navigation" | "toggle" | "action";
  value?: boolean;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
}

export default function AdminSettings() {
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);

  const [notifications, setNotifications] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [smsAlerts, setSmsAlerts] = useState(true);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout();
          router.replace("/login");
        },
      },
    ]);
  };

  const handleExportData = () => {
    Alert.alert(
      "Export Data",
      "Data export functionality will be implemented here."
    );
  };

  const handleImportData = () => {
    Alert.alert(
      "Import Data",
      "Data import functionality will be implemented here."
    );
  };

  const handleBackupData = () => {
    Alert.alert(
      "Backup Data",
      "Creating backup... This may take a few minutes."
    );
  };

  const settingSections = [
    {
      title: "Account",
      items: [
        {
          id: "profile",
          title: "Profile Settings",
          subtitle: "Update your personal information",
          icon: <User size={20} color={colors.primary} />,
          type: "navigation" as const,
          onPress: () =>
            Alert.alert(
              "Profile",
              "Profile settings will be implemented here."
            ),
        },
        {
          id: "security",
          title: "Security & Privacy",
          subtitle: "Manage your account security",
          icon: <Shield size={20} color={colors.primary} />,
          type: "navigation" as const,
          onPress: () =>
            Alert.alert(
              "Security",
              "Security settings will be implemented here."
            ),
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        {
          id: "push_notifications",
          title: "Push Notifications",
          subtitle: "Receive notifications on your device",
          icon: <Bell size={20} color={colors.primary} />,
          type: "toggle" as const,
          value: notifications,
          onToggle: setNotifications,
        },
        {
          id: "email_alerts",
          title: "Email Alerts",
          subtitle: "Get important updates via email",
          icon: <Mail size={20} color={colors.primary} />,
          type: "toggle" as const,
          value: emailAlerts,
          onToggle: setEmailAlerts,
        },
        {
          id: "sms_alerts",
          title: "SMS Alerts",
          subtitle: "Receive critical alerts via SMS",
          icon: <Phone size={20} color={colors.primary} />,
          type: "toggle" as const,
          value: smsAlerts,
          onToggle: setSmsAlerts,
        },
      ],
    },
    {
      title: "Business Settings",
      items: [
        {
          id: "payment_methods",
          title: "Payment Methods",
          subtitle: "Manage accepted payment options",
          icon: <CreditCard size={20} color={colors.primary} />,
          type: "navigation" as const,
          onPress: () =>
            Alert.alert(
              "Payment Methods",
              "Payment settings will be implemented here."
            ),
        },
        {
          id: "shipping_settings",
          title: "Shipping & Delivery",
          subtitle: "Configure delivery options",
          icon: <Truck size={20} color={colors.primary} />,
          type: "navigation" as const,
          onPress: () =>
            Alert.alert(
              "Shipping",
              "Shipping settings will be implemented here."
            ),
        },
        {
          id: "website_settings",
          title: "Website Integration",
          subtitle: "Connect with your website",
          icon: <Globe size={20} color={colors.primary} />,
          type: "navigation" as const,
          onPress: () =>
            Alert.alert(
              "Website",
              "Website integration will be implemented here."
            ),
        },
      ],
    },
    {
      title: "Data Management",
      items: [
        {
          id: "auto_backup",
          title: "Auto Backup",
          subtitle: "Automatically backup your data",
          icon: <Database size={20} color={colors.primary} />,
          type: "toggle" as const,
          value: autoBackup,
          onToggle: setAutoBackup,
        },
        {
          id: "export_data",
          title: "Export Data",
          subtitle: "Download your business data",
          icon: <Download size={20} color={colors.primary} />,
          type: "action" as const,
          onPress: handleExportData,
        },
        {
          id: "import_data",
          title: "Import Data",
          subtitle: "Upload data from external sources",
          icon: <Upload size={20} color={colors.primary} />,
          type: "action" as const,
          onPress: handleImportData,
        },
        {
          id: "backup_now",
          title: "Backup Now",
          subtitle: "Create an immediate backup",
          icon: <Database size={20} color={colors.success} />,
          type: "action" as const,
          onPress: handleBackupData,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          id: "help_center",
          title: "Help Center",
          subtitle: "Get help and support",
          icon: <HelpCircle size={20} color={colors.primary} />,
          type: "navigation" as const,
          onPress: () =>
            Alert.alert("Help", "Help center will be implemented here."),
        },
        {
          id: "contact_support",
          title: "Contact Support",
          subtitle: "Reach out to our support team",
          icon: <Mail size={20} color={colors.primary} />,
          type: "navigation" as const,
          onPress: () =>
            Alert.alert("Support", "Contact support will be implemented here."),
        },
      ],
    },
  ];

  const SettingItem: React.FC<{ item: SettingItem }> = ({ item }) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={item.onPress}
      disabled={item.type === "toggle"}
    >
      <View style={styles.settingIcon}>{item.icon}</View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{item.title}</Text>
        {item.subtitle && (
          <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
        )}
      </View>
      <View style={styles.settingAction}>
        {item.type === "toggle" && (
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{ false: colors.gray300, true: colors.primary + "40" }}
            thumbColor={item.value ? colors.primary : colors.gray400}
          />
        )}
        {item.type === "navigation" && (
          <ChevronRight size={20} color={colors.gray400} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Admin Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileInfo}>
            <View style={styles.avatar}>
              <User size={24} color={colors.white} />
            </View>
            <View style={styles.profileDetails}>
              <Text style={styles.profileName}>
                {user?.name || "Admin User"}
              </Text>
              <Text style={styles.profileRole}>Administrator</Text>
              <Text style={styles.profileOrganization}>
                {user?.organization || "Ambika Surgicals"}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editProfileButton}>
            <SettingsIcon size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Settings Sections */}
        {settingSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item) => (
                <SettingItem key={item.id} item={item} />
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color={colors.error} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Ambika Surgicals Admin</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.copyright}>
            © 2024 Ambika Surgicals. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.accent,
  },
  profileCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  profileDetails: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 2,
  },
  profileRole: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "600",
    marginBottom: 2,
  },
  profileOrganization: {
    fontSize: 12,
    color: colors.gray600,
  },
  editProfileButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.gray100,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.gray600,
    marginBottom: 8,
    marginHorizontal: 20,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 12,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.gray50,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: colors.gray600,
  },
  settingAction: {
    marginLeft: 12,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.error,
  },
  appInfo: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  appInfoText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 12,
    color: colors.gray600,
    marginBottom: 8,
  },
  copyright: {
    fontSize: 10,
    color: colors.gray500,
    textAlign: "center",
    lineHeight: 14,
  },
});
