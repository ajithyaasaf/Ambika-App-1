import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Search,
  Filter,
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  Truck,
  Package,
  Phone,
  MapPin,
} from "lucide-react-native";
import colors from "@/constants/colors";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

interface AdminOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  status:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  orderDate: string;
  deliveryAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  trackingNumber?: string;
}

const mockOrders: AdminOrder[] = [
  {
    id: "ORD001",
    customerName: "Dr. Selvaa Kumar",
    customerPhone: "+91 98765 43210",
    customerEmail: "selvaa@hospital.com",
    items: [
      {
        id: "1",
        name: "Elastic Adhesive Bandage - 2 inch",
        quantity: 5,
        price: 45,
      },
      {
        id: "2",
        name: "Sterile Gauze Pads - 4x4 inch",
        quantity: 10,
        price: 25,
      },
    ],
    total: 475,
    status: "pending",
    orderDate: "2024-01-20",
    deliveryAddress: {
      line1: "City General Hospital",
      line2: "Medical Supplies Department",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600001",
    },
    paymentMethod: "COD",
  },
  {
    id: "ORD002",
    customerName: "Apollo Clinic",
    customerPhone: "+91 98765 43211",
    customerEmail: "supplies@apollo.com",
    items: [
      { id: "3", name: "Medical Tape - 1 inch", quantity: 20, price: 35 },
      { id: "4", name: "Surgical Gloves - Medium", quantity: 5, price: 120 },
    ],
    total: 1300,
    status: "confirmed",
    orderDate: "2024-01-19",
    deliveryAddress: {
      line1: "Apollo Clinic",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
    },
    paymentMethod: "Online",
    trackingNumber: "AMB123456789",
  },
  {
    id: "ORD003",
    customerName: "Max Healthcare",
    customerPhone: "+91 98765 43212",
    customerEmail: "procurement@max.com",
    items: [
      {
        id: "1",
        name: "Elastic Adhesive Bandage - 2 inch",
        quantity: 50,
        price: 45,
      },
    ],
    total: 2250,
    status: "delivered",
    orderDate: "2024-01-15",
    deliveryAddress: {
      line1: "Max Healthcare",
      line2: "Central Procurement",
      city: "Delhi",
      state: "Delhi",
      pincode: "110001",
    },
    paymentMethod: "Online",
    trackingNumber: "AMB987654321",
  },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState<AdminOrder[]>(mockOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const statusOptions = [
    "All",
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatus === "All" || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return colors.warning;
      case "confirmed":
        return colors.primary;
      case "processing":
        return colors.info;
      case "shipped":
        return colors.secondary;
      case "delivered":
        return colors.success;
      case "cancelled":
        return colors.error;
      default:
        return colors.gray400;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock size={16} color={colors.warning} />;
      case "confirmed":
        return <CheckCircle size={16} color={colors.primary} />;
      case "processing":
        return <Package size={16} color={colors.info} />;
      case "shipped":
        return <Truck size={16} color={colors.secondary} />;
      case "delivered":
        return <CheckCircle size={16} color={colors.success} />;
      case "cancelled":
        return <AlertTriangle size={16} color={colors.error} />;
      default:
        return null;
    }
  };

  const updateOrderStatus = (
    orderId: string,
    newStatus: AdminOrder["status"]
  ) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: newStatus,
              trackingNumber:
                newStatus === "shipped"
                  ? `AMB${Date.now()}`
                  : order.trackingNumber,
            }
          : order
      )
    );
    Alert.alert("Success", `Order ${orderId} status updated to ${newStatus}`);
  };

  const OrderCard: React.FC<{ order: AdminOrder }> = ({ order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>{order.id}</Text>
          <Text style={styles.customerName}>{order.customerName}</Text>
        </View>
        <View style={styles.orderStatus}>
          {getStatusIcon(order.status)}
          <Text
            style={[styles.statusText, { color: getStatusColor(order.status) }]}
          >
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <Text style={styles.orderAmount}>₹{order.total.toLocaleString()}</Text>
        <Text style={styles.orderDate}>
          {new Date(order.orderDate).toLocaleDateString("en-IN")}
        </Text>
      </View>

      <View style={styles.orderActions}>
        <TouchableOpacity
          style={styles.viewButton}
          onPress={() => {
            setSelectedOrder(order);
            setShowOrderModal(true);
          }}
        >
          <Eye size={16} color={colors.primary} />
          <Text style={styles.viewButtonText}>View Details</Text>
        </TouchableOpacity>

        {order.status === "pending" && (
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={() => updateOrderStatus(order.id, "confirmed")}
          >
            <Text style={styles.confirmButtonText}>Confirm</Text>
          </TouchableOpacity>
        )}

        {order.status === "confirmed" && (
          <TouchableOpacity
            style={styles.processButton}
            onPress={() => updateOrderStatus(order.id, "processing")}
          >
            <Text style={styles.processButtonText}>Process</Text>
          </TouchableOpacity>
        )}

        {order.status === "processing" && (
          <TouchableOpacity
            style={styles.shipButton}
            onPress={() => updateOrderStatus(order.id, "shipped")}
          >
            <Text style={styles.shipButtonText}>Ship</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const OrderDetailsModal: React.FC = () => {
    if (!selectedOrder) return null;

    return (
      <Modal
        visible={showOrderModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowOrderModal(false)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Order Details</Text>
            <View style={{ width: 50 }} />
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Order Info */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Order Information</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Order ID:</Text>
                <Text style={styles.infoValue}>{selectedOrder.id}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Date:</Text>
                <Text style={styles.infoValue}>
                  {new Date(selectedOrder.orderDate).toLocaleDateString(
                    "en-IN"
                  )}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Status:</Text>
                <View style={styles.statusBadge}>
                  {getStatusIcon(selectedOrder.status)}
                  <Text
                    style={[
                      styles.statusBadgeText,
                      { color: getStatusColor(selectedOrder.status) },
                    ]}
                  >
                    {selectedOrder.status.charAt(0).toUpperCase() +
                      selectedOrder.status.slice(1)}
                  </Text>
                </View>
              </View>
              {selectedOrder.trackingNumber && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Tracking:</Text>
                  <Text style={styles.infoValue}>
                    {selectedOrder.trackingNumber}
                  </Text>
                </View>
              )}
            </View>

            {/* Customer Info */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Customer Information</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Name:</Text>
                <Text style={styles.infoValue}>
                  {selectedOrder.customerName}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Phone:</Text>
                <View style={styles.contactRow}>
                  <Text style={styles.infoValue}>
                    {selectedOrder.customerPhone}
                  </Text>
                  <TouchableOpacity style={styles.contactButton}>
                    <Phone size={16} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={styles.infoValue}>
                  {selectedOrder.customerEmail}
                </Text>
              </View>
            </View>

            {/* Delivery Address */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Delivery Address</Text>
              <View style={styles.addressContainer}>
                <MapPin size={16} color={colors.gray600} />
                <View style={styles.addressText}>
                  <Text style={styles.addressLine}>
                    {selectedOrder.deliveryAddress.line1}
                  </Text>
                  {selectedOrder.deliveryAddress.line2 && (
                    <Text style={styles.addressLine}>
                      {selectedOrder.deliveryAddress.line2}
                    </Text>
                  )}
                  <Text style={styles.addressLine}>
                    {selectedOrder.deliveryAddress.city},{" "}
                    {selectedOrder.deliveryAddress.state} -{" "}
                    {selectedOrder.deliveryAddress.pincode}
                  </Text>
                </View>
              </View>
            </View>

            {/* Order Items */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Order Items</Text>
              {selectedOrder.items.map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemQuantity}>
                      Qty: {item.quantity}
                    </Text>
                  </View>
                  <Text style={styles.itemPrice}>
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </Text>
                </View>
              ))}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total Amount:</Text>
                <Text style={styles.totalAmount}>
                  ₹{selectedOrder.total.toLocaleString()}
                </Text>
              </View>
            </View>

            {/* Payment Info */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Payment Information</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Method:</Text>
                <Text style={styles.infoValue}>
                  {selectedOrder.paymentMethod}
                </Text>
              </View>
            </View>

            {/* Status Update Actions */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Update Status</Text>
              <View style={styles.statusActions}>
                {selectedOrder.status === "pending" && (
                  <>
                    <TouchableOpacity
                      style={[
                        styles.statusActionButton,
                        { backgroundColor: colors.primary },
                      ]}
                      onPress={() => {
                        updateOrderStatus(selectedOrder.id, "confirmed");
                        setShowOrderModal(false);
                      }}
                    >
                      <Text style={styles.statusActionText}>Confirm Order</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.statusActionButton,
                        { backgroundColor: colors.error },
                      ]}
                      onPress={() => {
                        updateOrderStatus(selectedOrder.id, "cancelled");
                        setShowOrderModal(false);
                      }}
                    >
                      <Text style={styles.statusActionText}>Cancel Order</Text>
                    </TouchableOpacity>
                  </>
                )}
                {selectedOrder.status === "confirmed" && (
                  <TouchableOpacity
                    style={[
                      styles.statusActionButton,
                      { backgroundColor: colors.info },
                    ]}
                    onPress={() => {
                      updateOrderStatus(selectedOrder.id, "processing");
                      setShowOrderModal(false);
                    }}
                  >
                    <Text style={styles.statusActionText}>
                      Start Processing
                    </Text>
                  </TouchableOpacity>
                )}
                {selectedOrder.status === "processing" && (
                  <TouchableOpacity
                    style={[
                      styles.statusActionButton,
                      { backgroundColor: colors.secondary },
                    ]}
                    onPress={() => {
                      updateOrderStatus(selectedOrder.id, "shipped");
                      setShowOrderModal(false);
                    }}
                  >
                    <Text style={styles.statusActionText}>Mark as Shipped</Text>
                  </TouchableOpacity>
                )}
                {selectedOrder.status === "shipped" && (
                  <TouchableOpacity
                    style={[
                      styles.statusActionButton,
                      { backgroundColor: colors.success },
                    ]}
                    onPress={() => {
                      updateOrderStatus(selectedOrder.id, "delivered");
                      setShowOrderModal(false);
                    }}
                  >
                    <Text style={styles.statusActionText}>
                      Mark as Delivered
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Order Management</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Search size={20} color={colors.gray400} />
          <TextInput
            style={styles.searchText}
            placeholder="Search orders or customers..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray400}
          />
        </View>
      </View>

      {/* Status Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.statusFilter}
        contentContainerStyle={styles.statusFilterContent}
      >
        {statusOptions.map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.statusChip,
              selectedStatus === status && styles.statusChipActive,
            ]}
            onPress={() => setSelectedStatus(status)}
          >
            <Text
              style={[
                styles.statusChipText,
                selectedStatus === status && styles.statusChipTextActive,
              ]}
            >
              {status === "All"
                ? "All"
                : status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{orders.length}</Text>
          <Text style={styles.statLabel}>Total Orders</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.warning }]}>
            {orders.filter((o) => o.status === "pending").length}
          </Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.success }]}>
            {orders.filter((o) => o.status === "delivered").length}
          </Text>
          <Text style={styles.statLabel}>Delivered</Text>
        </View>
      </View>

      {/* Orders List */}
      <ScrollView
        style={styles.ordersList}
        showsVerticalScrollIndicator={false}
      >
        {filteredOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
        {filteredOrders.length === 0 && (
          <View style={styles.emptyState}>
            <Package size={48} color={colors.gray400} />
            <Text style={styles.emptyStateText}>No orders found</Text>
          </View>
        )}
      </ScrollView>

      <OrderDetailsModal />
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
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchText: {
    flex: 1,
    fontSize: 16,
    color: colors.accent,
  },
  statusFilter: {
    marginBottom: 16,
  },
  statusFilterContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  statusChip: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  statusChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  statusChipText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.gray600,
  },
  statusChipTextActive: {
    color: colors.white,
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 16,
  },
  statItem: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray600,
    textAlign: "center",
  },
  ordersList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  orderCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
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
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 4,
  },
  customerName: {
    fontSize: 14,
    color: colors.gray600,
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
  orderDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  orderAmount: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
  },
  orderDate: {
    fontSize: 12,
    color: colors.gray500,
  },
  orderActions: {
    flexDirection: "row",
    gap: 8,
  },
  viewButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.gray100,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  viewButtonText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "500",
  },
  confirmButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  confirmButtonText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: "600",
  },
  processButton: {
    backgroundColor: colors.info,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  processButtonText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: "600",
  },
  shipButton: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  shipButtonText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: colors.gray500,
    marginTop: 12,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
  },
  closeText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: "600",
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.gray600,
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: "500",
    flex: 2,
    textAlign: "right",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flex: 2,
    justifyContent: "flex-end",
  },
  statusBadgeText: {
    fontSize: 14,
    fontWeight: "600",
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 2,
    justifyContent: "flex-end",
  },
  contactButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.gray100,
    alignItems: "center",
    justifyContent: "center",
  },
  addressContainer: {
    flexDirection: "row",
    gap: 12,
  },
  addressText: {
    flex: 1,
  },
  addressLine: {
    fontSize: 14,
    color: colors.accent,
    marginBottom: 2,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    color: colors.accent,
    marginBottom: 2,
  },
  itemQuantity: {
    fontSize: 12,
    color: colors.gray600,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.accent,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 2,
    borderTopColor: colors.gray200,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.primary,
  },
  statusActions: {
    gap: 12,
  },
  statusActionButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  statusActionText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
});
