import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  User,
  MapPin,
  CreditCard,
  Bell,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
  Building,
  Phone,
  Mail,
  BarChart3,
  Package,
  Users,
  ShoppingCart,
} from "lucide-react-native";
import { router } from "expo-router";
import colors from "@/constants/colors";
import { useUserStore } from "@/store/user-store";

export default function ProfileScreen() {
  const { user, logout } = useUserStore();
  const isAdmin = user?.role === "hospital_admin";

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

  const adminMenuItems = [
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      subtitle: "View sales and performance metrics",
      onPress: () =>
        Alert.alert("Admin Feature", "Analytics dashboard coming soon!"),
    },
    {
      icon: Package,
      title: "Product Management",
      subtitle: "Add, edit, and manage products",
      onPress: () =>
        Alert.alert("Admin Feature", "Product management coming soon!"),
    },
    {
      icon: ShoppingCart,
      title: "Order Management",
      subtitle: "View and manage customer orders",
      onPress: () =>
        Alert.alert("Admin Feature", "Order management coming soon!"),
    },
    {
      icon: Users,
      title: "Customer Management",
      subtitle: "Manage customer accounts",
      onPress: () =>
        Alert.alert("Admin Feature", "Customer management coming soon!"),
    },
  ];

  const userMenuItems = [
    {
      icon: MapPin,
      title: "Delivery Addresses",
      subtitle: "Manage your delivery locations",
      onPress: () => router.push("/addresses"),
    },
    {
      icon: CreditCard,
      title: "Payment Methods",
      subtitle: "Manage cards and payment options",
      onPress: () => router.push("/payment-methods"),
    },
    {
      icon: Bell,
      title: "Notifications",
      subtitle: "Manage notification preferences",
      onPress: () => router.push("/notifications"),
    },
    {
      icon: HelpCircle,
      title: "Help & Support",
      subtitle: "Get help and contact support",
      onPress: () => router.push("/support"),
    },
    {
      icon: Settings,
      title: "Settings",
      subtitle: "App preferences and privacy",
      onPress: () => router.push("/settings"),
    },
  ];

  const menuItems = isAdmin ? adminMenuItems : userMenuItems;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {isAdmin ? "Admin Panel" : "Profile"}
          </Text>
          {isAdmin && (
            <View style={styles.adminBadge}>
              <Text style={styles.adminBadgeText}>ADMIN</Text>
            </View>
          )}
        </View>

        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <User size={32} color={colors.primary} />
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userRole}>
              {user?.role === "doctor"
                ? "👨‍⚕️ Doctor"
                : user?.role === "hospital_admin"
                ? "🔐 Administrator"
                : user?.role === "clinic_staff"
                ? "🏥 Clinic Staff"
                : "👤 Individual"}
            </Text>

            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <Phone size={14} color={colors.gray500} />
                <Text style={styles.contactText}>{user?.phone}</Text>
              </View>

              {user?.email && (
                <View style={styles.contactItem}>
                  <Mail size={14} color={colors.gray500} />
                  <Text style={styles.contactText}>{user.email}</Text>
                </View>
              )}

              {user?.organization && (
                <View style={styles.contactItem}>
                  <Building size={14} color={colors.gray500} />
                  <Text style={styles.contactText}>{user.organization}</Text>
                </View>
              )}
            </View>
          </View>

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Total Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>₹45,280</Text>
            <Text style={styles.statLabel}>Total Spent</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Active Orders</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={styles.menuIcon}>
                <item.icon size={20} color={colors.primary} />
              </View>

              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>

              <ChevronRight size={20} color={colors.gray400} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>Ambika Surgicals v1.0.0</Text>
          <Text style={styles.appDescription}>
            Your trusted partner for medical supplies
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.accent,
  },
  adminBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  adminBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: "700",
  },
  userCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "flex-start",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.highlight,
    alignItems: "center",
    justifyContent: "center",
  },
  userInfo: {
    flex: 1,
    marginLeft: 16,
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
    marginBottom: 12,
  },
  contactInfo: {
    gap: 6,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  contactText: {
    fontSize: 14,
    color: colors.gray600,
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.gray100,
    borderRadius: 8,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  statsContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray600,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.gray200,
  },
  menuContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.highlight,
    alignItems: "center",
    justifyContent: "center",
  },
  menuContent: {
    flex: 1,
    marginLeft: 16,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
    color: colors.gray600,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.error,
  },
  appInfo: {
    alignItems: "center",
    paddingVertical: 32,
  },
  appVersion: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.gray600,
    marginBottom: 4,
  },
  appDescription: {
    fontSize: 12,
    color: colors.gray500,
  },
});
