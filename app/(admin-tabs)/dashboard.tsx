import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  AlertTriangle,
  Clock,
  CheckCircle,
  ClipboardList,
} from "lucide-react-native";
import colors from "@/constants/colors";
import { useUserStore } from "@/store/user-store";

const { width } = Dimensions.get("window");

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeType,
  icon,
  color,
}) => (
  <View style={[styles.statCard, { borderLeftColor: color }]}>
    <View style={styles.statHeader}>
      <View style={[styles.iconContainer, { backgroundColor: color + "20" }]}>
        {icon}
      </View>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text
      style={[
        styles.statChange,
        { color: changeType === "positive" ? colors.success : colors.error },
      ]}
    >
      {change}
    </Text>
  </View>
);

interface QuickActionProps {
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
  color: string;
}

const QuickAction: React.FC<QuickActionProps> = ({
  title,
  icon,
  onPress,
  color,
}) => (
  <TouchableOpacity style={styles.quickAction} onPress={onPress}>
    <View style={[styles.quickActionIcon, { backgroundColor: color }]}>
      {icon}
    </View>
    <Text style={styles.quickActionText}>{title}</Text>
  </TouchableOpacity>
);

export default function AdminDashboard() {
  const user = useUserStore((state) => state.user);

  const stats = [
    {
      title: "Total Revenue",
      value: "₹2,45,680",
      change: "+12.5% from last month",
      changeType: "positive" as const,
      icon: <DollarSign size={20} color={colors.success} />,
      color: colors.success,
    },
    {
      title: "Total Orders",
      value: "1,247",
      change: "+8.2% from last month",
      changeType: "positive" as const,
      icon: <ShoppingCart size={20} color={colors.primary} />,
      color: colors.primary,
    },
    {
      title: "Active Customers",
      value: "892",
      change: "+15.3% from last month",
      changeType: "positive" as const,
      icon: <Users size={20} color={colors.warning} />,
      color: colors.warning,
    },
    {
      title: "Low Stock Items",
      value: "23",
      change: "+5 from yesterday",
      changeType: "negative" as const,
      icon: <AlertTriangle size={20} color={colors.error} />,
      color: colors.error,
    },
  ];

  const quickActions = [
    {
      title: "Add Product",
      icon: <Package size={24} color={colors.white} />,
      onPress: () => console.log("Add Product"),
      color: colors.primary,
    },
    {
      title: "View Orders",
      icon: <ClipboardList size={24} color={colors.white} />,
      onPress: () => console.log("View Orders"),
      color: colors.success,
    },
    {
      title: "Manage Stock",
      icon: <TrendingUp size={24} color={colors.white} />,
      onPress: () => console.log("Manage Stock"),
      color: colors.warning,
    },
    {
      title: "Customer Support",
      icon: <Users size={24} color={colors.white} />,
      onPress: () => console.log("Customer Support"),
      color: colors.error,
    },
  ];

  const recentOrders = [
    {
      id: "ORD001",
      customer: "City General Hospital",
      amount: "₹12,450",
      status: "pending",
      time: "2 hours ago",
    },
    {
      id: "ORD002",
      customer: "Apollo Clinic",
      amount: "₹8,920",
      status: "completed",
      time: "4 hours ago",
    },
    {
      id: "ORD003",
      customer: "Max Healthcare",
      amount: "₹15,680",
      status: "processing",
      time: "6 hours ago",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return colors.success;
      case "processing":
        return colors.warning;
      case "pending":
        return colors.error;
      default:
        return colors.gray400;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} color={colors.success} />;
      case "processing":
        return <Clock size={16} color={colors.warning} />;
      case "pending":
        return <AlertTriangle size={16} color={colors.error} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.userName}>{user?.name || "Admin"}</Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.date}>
              {new Date().toLocaleDateString("en-IN", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <QuickAction key={index} {...action} />
            ))}
          </View>
        </View>

        {/* Recent Orders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Orders</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.ordersContainer}>
            {recentOrders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>{order.id}</Text>
                  <View style={styles.orderStatus}>
                    {getStatusIcon(order.status)}
                    <Text
                      style={[
                        styles.statusText,
                        { color: getStatusColor(order.status) },
                      ]}
                    >
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </Text>
                  </View>
                </View>
                <Text style={styles.customerName}>{order.customer}</Text>
                <View style={styles.orderFooter}>
                  <Text style={styles.orderAmount}>{order.amount}</Text>
                  <Text style={styles.orderTime}>{order.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Performance Chart Placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sales Performance</Text>
          <View style={styles.chartPlaceholder}>
            <TrendingUp size={48} color={colors.gray400} />
            <Text style={styles.chartPlaceholderText}>
              Chart will be implemented here
            </Text>
          </View>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  greeting: {
    fontSize: 16,
    color: colors.gray600,
  },
  userName: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.accent,
    marginTop: 4,
  },
  headerRight: {
    alignItems: "flex-end",
  },
  date: {
    fontSize: 14,
    color: colors.gray600,
    fontWeight: "500",
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 12,
  },
  statCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    width: (width - 52) / 2,
    borderLeftWidth: 4,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  statTitle: {
    fontSize: 12,
    color: colors.gray600,
    fontWeight: "500",
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 4,
  },
  statChange: {
    fontSize: 11,
    fontWeight: "500",
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
  },
  viewAllText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  quickAction: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    width: (width - 52) / 2,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.accent,
    textAlign: "center",
  },
  ordersContainer: {
    gap: 12,
  },
  orderCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  orderId: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.accent,
  },
  orderStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  customerName: {
    fontSize: 16,
    color: colors.gray600,
    marginBottom: 12,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent,
  },
  orderTime: {
    fontSize: 12,
    color: colors.gray500,
  },
  chartPlaceholder: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartPlaceholderText: {
    fontSize: 14,
    color: colors.gray500,
    marginTop: 8,
  },
});
