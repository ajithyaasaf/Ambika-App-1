import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Bell,
  Package,
  Truck,
  CreditCard,
  Settings,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Info,
} from "lucide-react-native";
import { router } from "expo-router";
import colors from "@/constants/colors";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "order" | "delivery" | "payment" | "promo" | "system";
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Order Confirmed",
    message: "Your order #ORD001 has been confirmed and is being processed.",
    type: "order",
    timestamp: "2 hours ago",
    isRead: false,
    actionUrl: "/(tabs)/orders",
  },
  {
    id: "2",
    title: "Out for Delivery",
    message:
      "Your package is out for delivery. Expected delivery: Today by 6 PM",
    type: "delivery",
    timestamp: "4 hours ago",
    isRead: false,
    actionUrl: "/(tabs)/orders",
  },
  {
    id: "3",
    title: "Payment Successful",
    message:
      "Payment of ₹1,250 for order #ORD001 has been processed successfully.",
    type: "payment",
    timestamp: "1 day ago",
    isRead: true,
    actionUrl: "/(tabs)/orders",
  },
  {
    id: "4",
    title: "Special Offer",
    message: "Get 20% off on all bandages this week! Use code: BANDAGE20",
    type: "promo",
    timestamp: "2 days ago",
    isRead: true,
    actionUrl: "/(tabs)/products",
  },
  {
    id: "5",
    title: "System Maintenance",
    message:
      "Scheduled maintenance on Sunday, 2:00 AM - 4:00 AM. Service may be temporarily unavailable.",
    type: "system",
    timestamp: "3 days ago",
    isRead: true,
  },
];

export default function NotificationsScreen() {
  const [notifications, setNotifications] =
    useState<Notification[]>(mockNotifications);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "order":
        return <Package size={20} color={colors.primary} />;
      case "delivery":
        return <Truck size={20} color={colors.success} />;
      case "payment":
        return <CreditCard size={20} color={colors.success} />;
      case "promo":
        return <Bell size={20} color={colors.warning} />;
      case "system":
        return <Info size={20} color={colors.info} />;
      default:
        return <Bell size={20} color={colors.gray500} />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "order":
        return colors.primary;
      case "delivery":
        return colors.success;
      case "payment":
        return colors.success;
      case "promo":
        return colors.warning;
      case "system":
        return colors.info;
      default:
        return colors.gray500;
    }
  };

  const markAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const deleteNotification = (notificationId: string) => {
    Alert.alert(
      "Delete Notification",
      "Are you sure you want to delete this notification?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setNotifications((prev) =>
              prev.filter((notification) => notification.id !== notificationId)
            );
          },
        },
      ]
    );
  };

  const handleNotificationPress = (notification: Notification) => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    if (notification.actionUrl) {
      router.push(notification.actionUrl);
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        !item.isRead && styles.unreadNotification,
      ]}
      onPress={() => handleNotificationPress(item)}
    >
      <View style={styles.notificationIcon}>
        {getNotificationIcon(item.type)}
      </View>

      <View style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          <Text style={styles.notificationTime}>{item.timestamp}</Text>
        </View>

        <Text style={styles.notificationMessage}>{item.message}</Text>

        {!item.isRead && (
          <View
            style={[
              styles.unreadIndicator,
              { backgroundColor: getNotificationColor(item.type) },
            ]}
          />
        )}
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteNotification(item.id)}
      >
        <Trash2 size={16} color={colors.gray400} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => router.push("/notifications/settings")}
        >
          <Settings size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Notification Settings */}
      <View style={styles.settingsContainer}>
        <Text style={styles.settingsTitle}>Notification Preferences</Text>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Bell size={20} color={colors.primary} />
            <Text style={styles.settingLabel}>Push Notifications</Text>
          </View>
          <Switch
            value={pushEnabled}
            onValueChange={setPushEnabled}
            trackColor={{ false: colors.gray300, true: colors.primaryLight }}
            thumbColor={pushEnabled ? colors.primary : colors.gray400}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Email Notifications</Text>
          </View>
          <Switch
            value={emailEnabled}
            onValueChange={setEmailEnabled}
            trackColor={{ false: colors.gray300, true: colors.primaryLight }}
            thumbColor={emailEnabled ? colors.primary : colors.gray400}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>SMS Notifications</Text>
          </View>
          <Switch
            value={smsEnabled}
            onValueChange={setSmsEnabled}
            trackColor={{ false: colors.gray300, true: colors.primaryLight }}
            thumbColor={smsEnabled ? colors.primary : colors.gray400}
          />
        </View>
      </View>

      {/* Notifications List */}
      <View style={styles.notificationsContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Notifications</Text>
          <TouchableOpacity
            onPress={() => {
              setNotifications((prev) =>
                prev.map((notification) => ({ ...notification, isRead: true }))
              );
            }}
          >
            <Text style={styles.markAllRead}>Mark All Read</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={notifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.notificationsList}
        />
      </View>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.accent,
  },
  settingsButton: {
    padding: 8,
  },
  settingsContainer: {
    backgroundColor: colors.white,
    marginTop: 8,
    padding: 20,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: colors.accent,
  },
  notificationsContainer: {
    flex: 1,
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.white,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.accent,
  },
  markAllRead: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
  },
  notificationsList: {
    paddingVertical: 8,
  },
  notificationItem: {
    flexDirection: "row",
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  notificationIcon: {
    marginRight: 16,
    marginTop: 2,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    flex: 1,
    marginRight: 8,
  },
  notificationTime: {
    fontSize: 12,
    color: colors.gray500,
  },
  notificationMessage: {
    fontSize: 14,
    color: colors.gray600,
    lineHeight: 20,
    marginBottom: 8,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
});
