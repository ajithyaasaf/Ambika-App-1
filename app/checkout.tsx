import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Truck,
  Plus,
  Check,
} from "lucide-react-native";
import { router } from "expo-router";
import colors from "@/constants/colors";
import { useCartStore } from "@/store/cart-store";
import { useUserStore } from "@/store/user-store";

export default function CheckoutScreen() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { addresses, addOrder } = useUserStore();
  const [selectedAddress, setSelectedAddress] = useState(
    addresses[0]?.id || ""
  );
  const [selectedDelivery, setSelectedDelivery] = useState<
    "standard" | "express" | "same-day"
  >("standard");
  const [selectedPayment, setSelectedPayment] = useState<
    "upi" | "card" | "netbanking" | "cod"
  >("cod");
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);

  const deliveryOptions = [
    {
      id: "standard",
      name: "Standard Delivery",
      time: "3-5 business days",
      price: 0,
    },
    {
      id: "express",
      name: "Express Delivery",
      time: "1-2 business days",
      price: 99,
    },
    {
      id: "same-day",
      name: "Same Day Delivery",
      time: "Within 6 hours",
      price: 199,
    },
  ];

  const paymentMethods = [
    {
      id: "cod",
      name: "Cash on Delivery",
      icon: "💵",
      subtitle: "Pay when you receive",
    },
    {
      id: "upi",
      name: "UPI Payment",
      icon: "📱",
      subtitle: "PhonePe, GPay, Paytm",
    },
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: "💳",
      subtitle: "Visa, Mastercard, RuPay",
    },
    {
      id: "netbanking",
      name: "Net Banking",
      icon: "🏦",
      subtitle: "All major banks",
    },
  ];

  const subtotal = getTotalPrice();
  const deliveryCharge =
    deliveryOptions.find((d) => d.id === selectedDelivery)?.price || 0;
  const total = subtotal + deliveryCharge - promoDiscount;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "ambika10") {
      const discount = Math.floor(subtotal * 0.1);
      setPromoDiscount(discount);
      Alert.alert("Promo Applied!", `You saved ₹${discount}`);
    } else {
      Alert.alert("Invalid Promo Code", "Please enter a valid promo code");
    }
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      Alert.alert("Address Required", "Please select a delivery address");
      return;
    }

    const newOrder = {
      id: `ORD${Date.now()}`,
      items,
      total,
      status: "pending" as const,
      orderDate: new Date().toISOString().split("T")[0],
      shippingAddress: addresses.find((addr) => addr.id === selectedAddress)!,
    };

    addOrder(newOrder);
    clearCart();

    Alert.alert(
      "Order Placed Successfully!",
      `Your order #${newOrder.id} has been placed successfully.`,
      [
        {
          text: "View Orders",
          onPress: () => router.replace("/(tabs)/orders"),
        },
        {
          text: "Continue Shopping",
          onPress: () => router.replace("/(tabs)"),
        },
      ]
    );
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color={colors.accent} />
          </TouchableOpacity>
          <Text style={styles.title}>Checkout</Text>
        </View>

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.accent} />
        </TouchableOpacity>
        <Text style={styles.title}>Checkout</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Delivery Address */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MapPin size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>Delivery Address</Text>
          </View>

          {addresses.map((address) => (
            <TouchableOpacity
              key={address.id}
              style={[
                styles.addressCard,
                selectedAddress === address.id && styles.selectedCard,
              ]}
              onPress={() => setSelectedAddress(address.id)}
            >
              <View style={styles.addressHeader}>
                <View style={styles.addressInfo}>
                  <Text style={styles.addressName}>{address.name}</Text>
                  <Text style={styles.addressPhone}>{address.phone}</Text>
                </View>

                {selectedAddress === address.id && (
                  <Check size={20} color={colors.primary} />
                )}
              </View>

              <Text style={styles.addressText}>
                {address.addressLine1}
                {address.addressLine2 && `, ${address.addressLine2}`}
              </Text>
              <Text style={styles.addressText}>
                {address.city}, {address.state} - {address.pincode}
              </Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.addButton}>
            <Plus size={16} color={colors.primary} />
            <Text style={styles.addButtonText}>Add New Address</Text>
          </TouchableOpacity>
        </View>

        {/* Delivery Options */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Truck size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>Delivery Options</Text>
          </View>

          {deliveryOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionCard,
                selectedDelivery === option.id && styles.selectedCard,
              ]}
              onPress={() => setSelectedDelivery(option.id as any)}
            >
              <View style={styles.optionInfo}>
                <Text style={styles.optionName}>{option.name}</Text>
                <Text style={styles.optionTime}>{option.time}</Text>
              </View>

              <View style={styles.optionPrice}>
                <Text style={styles.optionPriceText}>
                  {option.price === 0 ? "Free" : `₹${option.price}`}
                </Text>
                {selectedDelivery === option.id && (
                  <Check size={16} color={colors.primary} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Promo Code */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Promo Code</Text>
          <View style={styles.promoContainer}>
            <TextInput
              style={styles.promoInput}
              placeholder="Enter promo code"
              value={promoCode}
              onChangeText={setPromoCode}
              placeholderTextColor={colors.gray400}
            />
            <TouchableOpacity
              style={styles.promoButton}
              onPress={handleApplyPromo}
            >
              <Text style={styles.promoButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <CreditCard size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>Payment Method</Text>
          </View>

          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentCard,
                selectedPayment === method.id && styles.selectedCard,
              ]}
              onPress={() => setSelectedPayment(method.id as any)}
            >
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentIcon}>{method.icon}</Text>
                <View style={styles.paymentDetails}>
                  <Text style={styles.paymentName}>{method.name}</Text>
                  <Text style={styles.paymentSubtitle}>{method.subtitle}</Text>
                </View>
              </View>

              {selectedPayment === method.id && (
                <Check size={20} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Subtotal ({items.length} items)
            </Text>
            <Text style={styles.summaryValue}>₹{subtotal}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Charges</Text>
            <Text style={styles.summaryValue}>
              {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
            </Text>
          </View>

          {promoDiscount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Promo Discount</Text>
              <Text style={[styles.summaryValue, { color: colors.success }]}>
                -₹{promoDiscount}
              </Text>
            </View>
          )}

          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderText}>Place Order • ₹{total}</Text>
        </TouchableOpacity>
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
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.white,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.accent,
  },
  section: {
    backgroundColor: colors.white,
    marginTop: 8,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
  },
  addressCard: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  selectedCard: {
    borderColor: colors.primary,
    backgroundColor: colors.highlight,
  },
  addressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  addressInfo: {
    flex: 1,
  },
  addressName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
  },
  addressPhone: {
    fontSize: 14,
    color: colors.gray600,
    marginTop: 2,
  },
  addressText: {
    fontSize: 14,
    color: colors.gray700,
    lineHeight: 20,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  addButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  optionCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  optionInfo: {
    flex: 1,
  },
  optionName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
  },
  optionTime: {
    fontSize: 14,
    color: colors.gray600,
    marginTop: 2,
  },
  optionPrice: {
    alignItems: "flex-end",
    gap: 4,
  },
  optionPriceText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  promoContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.accent,
  },
  promoButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  promoButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
  paymentCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  paymentInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  paymentIcon: {
    fontSize: 20,
  },
  paymentDetails: {
    flex: 1,
  },
  paymentName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 2,
  },
  paymentSubtitle: {
    fontSize: 12,
    color: colors.gray600,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.gray600,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.accent,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
    paddingTop: 12,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.primary,
  },
  bottomContainer: {
    backgroundColor: colors.white,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
  },
  placeOrderButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  placeOrderText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 18,
    color: colors.gray600,
  },
});
