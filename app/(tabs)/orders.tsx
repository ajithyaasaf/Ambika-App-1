import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react-native";
import { router } from "expo-router";
import colors from "@/constants/colors";
import { useUserStore } from "@/store/user-store";
import { Order } from "@/types/product";

const statusConfig = {
  pending: { icon: Clock, color: colors.warning, label: "Pending" },
  confirmed: { icon: Package, color: colors.primary, label: "Confirmed" },
  shipped: { icon: Truck, color: colors.highlight, label: "Shipped" },
  delivered: { icon: CheckCircle, color: colors.success, label: "Delivered" },
  cancelled: { icon: XCircle, color: colors.error, label: "Cancelled" },
};

export default function OrdersScreen() {
  const orders = useUserStore((state) => state.orders);
  const [selectedTab, setSelectedTab] = useState<
    "all" | "active" | "completed"
  >("all");

  const filteredOrders = orders.filter((order) => {
    if (selectedTab === "active") {
      return ["pending", "confirmed", "shipped"].includes(order.status);
    }
    if (selectedTab === "completed") {
      return ["delivered", "cancelled"].includes(order.status);
    }
    return true;
  });

  const handleOrderPress = (orderId: string) => {
    router.push(`/order/${orderId}`);
  };

  const renderOrder = ({ item }: { item: Order }) => {
    const StatusIcon = statusConfig[item.status].icon;

    return (
      <TouchableOpacity
        style={styles.orderCard}
        onPress={() => handleOrderPress(item.id)}
      >
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderId}>Order #{item.id}</Text>
            <Text style={styles.orderDate}>{item.orderDate}</Text>
          </View>

          <View style={styles.statusContainer}>
            <StatusIcon size={16} color={statusConfig[item.status].color} />
            <Text
              style={[
                styles.statusText,
                { color: statusConfig[item.status].color },
              ]}
            >
              {statusConfig[item.status].label}
            </Text>
          </View>
        </View>

        <View style={styles.orderItems}>
          {item.items.slice(0, 2).map((cartItem, index) => (
            <View key={index} style={styles.orderItem}>
              <Image
                source={{ uri: cartItem.product.image }}
                style={styles.itemImage}
              />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={1}>
                  {cartItem.product.name}
                </Text>
                <Text style={styles.itemQuantity}>
                  Qty: {cartItem.quantity}
                </Text>
              </View>
            </View>
          ))}

          {item.items.length > 2 && (
            <Text style={styles.moreItems}>
              +{item.items.length - 2} more items
            </Text>
          )}
        </View>

        <View style={styles.orderFooter}>
          <Text style={styles.orderTotal}>Total: ₹{item.total}</Text>
          {item.trackingNumber && (
            <Text style={styles.trackingNumber}>
              Tracking: {item.trackingNumber}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  if (orders.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>My Orders</Text>
        </View>

        <View style={styles.emptyContainer}>
          <Package size={64} color={colors.gray300} />
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptySubtitle}>
            Your order history will appear here
          </Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.push("/products")}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {[
          { key: "all", label: "All" },
          { key: "active", label: "Active" },
          { key: "completed", label: "Completed" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, selectedTab === tab.key && styles.activeTab]}
            onPress={() => setSelectedTab(tab.key as any)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab.key && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredOrders}
        renderItem={renderOrder}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.ordersList}
        showsVerticalScrollIndicator={false}
      />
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
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.accent,
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: "500",
    color: colors.gray600,
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: "600",
  },
  ordersList: {
    paddingVertical: 16,
  },
  orderCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    marginBottom: 16,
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
    alignItems: "flex-start",
    marginBottom: 16,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
  },
  orderDate: {
    fontSize: 14,
    color: colors.gray600,
    marginTop: 2,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
  },
  orderItems: {
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  itemImage: {
    width: 40,
    height: 40,
    borderRadius: 6,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.accent,
  },
  itemQuantity: {
    fontSize: 12,
    color: colors.gray600,
    marginTop: 2,
  },
  moreItems: {
    fontSize: 12,
    color: colors.gray500,
    fontStyle: "italic",
    marginTop: 4,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
    paddingTop: 12,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
  },
  trackingNumber: {
    fontSize: 12,
    color: colors.gray600,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.accent,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.gray600,
    textAlign: "center",
    marginBottom: 32,
  },
  shopButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  shopButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
