import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Plus,
  Minus,
  Shield,
  Truck,
  RotateCcw,
} from "lucide-react-native";
import { router, useLocalSearchParams } from "expo-router";
import colors from "@/constants/colors";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cart-store";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState<
    "details" | "specs" | "reviews"
  >("details");
  const addItem = useCartStore((state) => state.addItem);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Product not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    Alert.alert("Added to Cart", `${quantity} x ${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    router.push("/cart");
  };

  const getBulkPrice = (qty: number) => {
    if (!product.bulkPricing) return product.price;

    const applicableTier = product.bulkPricing
      .filter((tier) => qty >= tier.minQuantity)
      .sort((a, b) => b.minQuantity - a.minQuantity)[0];

    return applicableTier ? applicableTier.price : product.price;
  };

  const currentPrice = getBulkPrice(quantity);
  const savings = (product.price - currentPrice) * quantity;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.accent} />
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Share2 size={20} color={colors.accent} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Heart size={20} color={colors.accent} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.productImage} />
          {product.originalPrice && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>
                {Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100
                )}
                % OFF
              </Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>

          <View style={styles.ratingContainer}>
            <Star size={16} color={colors.warning} fill={colors.warning} />
            <Text style={styles.rating}>{product.rating}</Text>
            <Text style={styles.reviewCount}>
              ({product.reviewCount} reviews)
            </Text>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>₹{currentPrice}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
            )}
            {savings > 0 && <Text style={styles.savings}>Save ₹{savings}</Text>}
          </View>

          {/* Certifications */}
          <View style={styles.certificationsContainer}>
            <Shield size={16} color={colors.success} />
            <Text style={styles.certificationsText}>
              {product.certifications.join(" • ")}
            </Text>
          </View>

          {/* Quantity Selector */}
          <View style={styles.quantityContainer}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <View style={styles.quantitySelector}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={16} color={colors.gray600} />
              </TouchableOpacity>

              <Text style={styles.quantityText}>{quantity}</Text>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Plus size={16} color={colors.gray600} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Bulk Pricing */}
          {product.bulkPricing && (
            <View style={styles.bulkPricingContainer}>
              <Text style={styles.bulkPricingTitle}>Bulk Pricing</Text>
              {product.bulkPricing.map((tier, index) => (
                <View key={index} style={styles.bulkPricingTier}>
                  <Text style={styles.bulkPricingQuantity}>
                    {tier.minQuantity}+ units
                  </Text>
                  <Text style={styles.bulkPricingPrice}>
                    ₹{tier.price} each
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Truck size={20} color={colors.primary} />
              <Text style={styles.featureText}>
                Free delivery on orders above ₹500
              </Text>
            </View>
            <View style={styles.feature}>
              <RotateCcw size={20} color={colors.primary} />
              <Text style={styles.featureText}>
                Easy returns within 30 days
              </Text>
            </View>
            <View style={styles.feature}>
              <Shield size={20} color={colors.primary} />
              <Text style={styles.featureText}>100% authentic products</Text>
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabsContainer}>
            {[
              { key: "details", label: "Details" },
              { key: "specs", label: "Specifications" },
              { key: "reviews", label: "Reviews" },
            ].map((tab) => (
              <TouchableOpacity
                key={tab.key}
                style={[
                  styles.tab,
                  selectedTab === tab.key && styles.activeTab,
                ]}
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

          {/* Tab Content */}
          <View style={styles.tabContent}>
            {selectedTab === "details" && (
              <Text style={styles.description}>{product.description}</Text>
            )}

            {selectedTab === "specs" && (
              <View style={styles.specificationsContainer}>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <View key={key} style={styles.specificationRow}>
                    <Text style={styles.specificationKey}>{key}</Text>
                    <Text style={styles.specificationValue}>{value}</Text>
                  </View>
                ))}
              </View>
            )}

            {selectedTab === "reviews" && (
              <View style={styles.reviewsContainer}>
                <Text style={styles.reviewsPlaceholder}>
                  Reviews feature coming soon
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.addToCartButton}
          onPress={handleAddToCart}
        >
          <ShoppingCart size={20} color={colors.primary} />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyNowButton} onPress={handleBuyNow}>
          <Text style={styles.buyNowText}>Buy Now</Text>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.white,
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  headerButton: {
    padding: 8,
  },
  imageContainer: {
    position: "relative",
    backgroundColor: colors.white,
  },
  productImage: {
    width: "100%",
    height: 300,
  },
  discountBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: colors.error,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  discountText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "600",
  },
  productInfo: {
    backgroundColor: colors.white,
    padding: 20,
    marginTop: 8,
  },
  productName: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 12,
    lineHeight: 26,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 6,
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.accent,
  },
  reviewCount: {
    fontSize: 14,
    color: colors.gray600,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
  },
  currentPrice: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.primary,
  },
  originalPrice: {
    fontSize: 16,
    color: colors.gray400,
    textDecorationLine: "line-through",
  },
  savings: {
    fontSize: 14,
    color: colors.success,
    fontWeight: "600",
  },
  certificationsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.gray50,
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    gap: 8,
  },
  certificationsText: {
    fontSize: 12,
    color: colors.success,
    fontWeight: "600",
    flex: 1,
  },
  quantityContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  quantityLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.gray50,
    borderRadius: 8,
    padding: 4,
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    paddingHorizontal: 20,
  },
  bulkPricingContainer: {
    backgroundColor: colors.highlight,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  bulkPricingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: 12,
  },
  bulkPricingTier: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  bulkPricingQuantity: {
    fontSize: 14,
    color: colors.accent,
  },
  bulkPricingPrice: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  featuresContainer: {
    marginBottom: 24,
  },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  featureText: {
    fontSize: 14,
    color: colors.gray600,
    flex: 1,
  },
  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
    marginBottom: 20,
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
    fontSize: 14,
    fontWeight: "500",
    color: colors.gray600,
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: "600",
  },
  tabContent: {
    minHeight: 100,
  },
  description: {
    fontSize: 16,
    color: colors.gray700,
    lineHeight: 24,
  },
  specificationsContainer: {
    gap: 12,
  },
  specificationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  specificationKey: {
    fontSize: 14,
    color: colors.gray600,
    flex: 1,
  },
  specificationValue: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.accent,
    flex: 1,
    textAlign: "right",
  },
  reviewsContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  reviewsPlaceholder: {
    fontSize: 16,
    color: colors.gray500,
  },
  bottomActions: {
    flexDirection: "row",
    backgroundColor: colors.white,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
    gap: 12,
  },
  addToCartButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  addToCartText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
  },
  buyNowText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 18,
    color: colors.gray600,
  },
});
