import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Bell, MapPin } from "lucide-react-native";
import { router } from "expo-router";
import colors from "@/constants/colors";
import { useUserStore } from "@/store/user-store";
import { categories, featuredProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const user = useUserStore((state) => state.user);

  const handleProductPress = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  const handleCategoryPress = (categoryId: string) => {
    router.push(`/products?category=${categoryId}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.name} 👋</Text>
            </View>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() => router.push("/notifications" as any)}
            >
              <Bell size={24} color={colors.accent} />
            </TouchableOpacity>
          </View>

          <View style={styles.locationContainer}>
            <MapPin size={16} color={colors.gray500} />
            <Text style={styles.location}>
              {user?.organization || "Select delivery location"}
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TouchableOpacity
            style={styles.searchBar}
            onPress={() => router.push("/search")}
          >
            <Search size={20} color={colors.gray400} />
            <Text style={styles.searchPlaceholder}>
              Search medical supplies...
            </Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CategoryCard
                category={item}
                onPress={() => handleCategoryPress(item.id)}
              />
            )}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <TouchableOpacity onPress={() => router.push("/products")}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.productsGrid}>
            {featuredProducts.map((product) => (
              <View key={product.id} style={styles.productItem}>
                <ProductCard
                  product={product}
                  onPress={() => handleProductPress(product.id)}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Quick Reorder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Reorder</Text>
          <TouchableOpacity style={styles.reorderCard}>
            <Text style={styles.reorderTitle}>Reorder Previous Items</Text>
            <Text style={styles.reorderSubtitle}>
              Quickly reorder from your last 5 purchases
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bulk Order for B2B */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>B2B Services</Text>
          <TouchableOpacity
            style={styles.bulkOrderCard}
            onPress={() => router.push("/bulk-order" as any)}
          >
            <Text style={styles.bulkOrderTitle}>Bulk Order Management</Text>
            <Text style={styles.bulkOrderSubtitle}>
              Create templates, manage inventory, and place bulk orders
            </Text>
          </TouchableOpacity>
        </View>

        {/* Promotions */}
        <View style={styles.section}>
          <View style={styles.promoCard}>
            <Text style={styles.promoTitle}>🎉 Bulk Order Discount</Text>
            <Text style={styles.promoSubtitle}>
              Get up to 20% off on orders above ₹5,000
            </Text>
            <TouchableOpacity style={styles.promoButton}>
              <Text style={styles.promoButtonText}>Shop Now</Text>
            </TouchableOpacity>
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
    padding: 20,
    backgroundColor: colors.white,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  greeting: {
    fontSize: 14,
    color: colors.gray600,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.accent,
    marginTop: 2,
  },
  notificationButton: {
    padding: 8,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  location: {
    fontSize: 14,
    color: colors.gray500,
  },
  searchContainer: {
    padding: 20,
    paddingTop: 0,
    backgroundColor: colors.white,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.gray50,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.accent,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 16,
    color: colors.gray400,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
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
  seeAll: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
  },
  categoriesList: {
    paddingTop: 16,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  productItem: {
    width: "48%",
  },
  reorderCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  reorderTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 4,
  },
  reorderSubtitle: {
    fontSize: 14,
    color: colors.gray600,
  },
  bulkOrderCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  bulkOrderTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 4,
  },
  bulkOrderSubtitle: {
    fontSize: 14,
    color: colors.gray600,
  },
  promoCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 24,
    marginTop: 16,
    marginBottom: 24,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.white,
    marginBottom: 8,
  },
  promoSubtitle: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.9,
    marginBottom: 16,
  },
  promoButton: {
    backgroundColor: colors.white,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  promoButtonText: {
    color: colors.primary,
    fontWeight: "600",
    fontSize: 14,
  },
});
