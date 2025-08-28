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
  Plus,
  Edit3,
  Trash2,
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Filter,
} from "lucide-react-native";
import colors from "@/constants/colors";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  lowStockThreshold: number;
  status: "in_stock" | "low_stock" | "out_of_stock";
  lastUpdated: string;
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Elastic Adhesive Bandage - 2 inch",
    category: "Bandages",
    price: 45,
    stock: 150,
    lowStockThreshold: 20,
    status: "in_stock",
    lastUpdated: "2024-01-20",
  },
  {
    id: "2",
    name: "Sterile Gauze Pads - 4x4 inch",
    category: "Wound Care",
    price: 25,
    stock: 15,
    lowStockThreshold: 20,
    status: "low_stock",
    lastUpdated: "2024-01-19",
  },
  {
    id: "3",
    name: "Medical Tape - 1 inch",
    category: "Adhesives",
    price: 35,
    stock: 0,
    lowStockThreshold: 10,
    status: "out_of_stock",
    lastUpdated: "2024-01-18",
  },
  {
    id: "4",
    name: "Surgical Gloves - Medium",
    category: "PPE",
    price: 120,
    stock: 200,
    lowStockThreshold: 50,
    status: "in_stock",
    lastUpdated: "2024-01-20",
  },
];

export default function AdminInventory() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const categories = [
    "All",
    "Bandages",
    "Wound Care",
    "Adhesives",
    "PPE",
    "Surgical Kits",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_stock":
        return colors.success;
      case "low_stock":
        return colors.warning;
      case "out_of_stock":
        return colors.error;
      default:
        return colors.gray400;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "in_stock":
        return <Package size={16} color={colors.success} />;
      case "low_stock":
        return <AlertTriangle size={16} color={colors.warning} />;
      case "out_of_stock":
        return <TrendingDown size={16} color={colors.error} />;
      default:
        return null;
    }
  };

  const handleDeleteProduct = (productId: string) => {
    Alert.alert(
      "Delete Product",
      "Are you sure you want to delete this product?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setProducts(products.filter((p) => p.id !== productId));
          },
        },
      ]
    );
  };

  const handleUpdateStock = (productId: string, newStock: number) => {
    setProducts(
      products.map((product) => {
        if (product.id === productId) {
          const status =
            newStock === 0
              ? "out_of_stock"
              : newStock <= product.lowStockThreshold
              ? "low_stock"
              : "in_stock";
          return {
            ...product,
            stock: newStock,
            status,
            lastUpdated: new Date().toISOString().split("T")[0],
          };
        }
        return product;
      })
    );
  };

  const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <View style={styles.productCard}>
      <View style={styles.productHeader}>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productCategory}>{product.category}</Text>
        </View>
        <View style={styles.productActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setEditingProduct(product)}
          >
            <Edit3 size={16} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDeleteProduct(product.id)}
          >
            <Trash2 size={16} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.productDetails}>
        <View style={styles.priceStock}>
          <Text style={styles.price}>₹{product.price}</Text>
          <View style={styles.stockInfo}>
            {getStatusIcon(product.status)}
            <Text
              style={[
                styles.stockText,
                { color: getStatusColor(product.status) },
              ]}
            >
              {product.stock} units
            </Text>
          </View>
        </View>

        <View style={styles.stockActions}>
          <TouchableOpacity
            style={styles.stockButton}
            onPress={() =>
              handleUpdateStock(product.id, Math.max(0, product.stock - 10))
            }
          >
            <Text style={styles.stockButtonText}>-10</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.stockButton}
            onPress={() => handleUpdateStock(product.id, product.stock + 10)}
          >
            <Text style={styles.stockButtonText}>+10</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.lastUpdated}>
        Last updated: {new Date(product.lastUpdated).toLocaleDateString()}
      </Text>
    </View>
  );

  const AddProductModal: React.FC = () => {
    const [newProduct, setNewProduct] = useState({
      name: "",
      category: "Bandages",
      price: "",
      stock: "",
      lowStockThreshold: "",
    });

    const handleSave = () => {
      if (!newProduct.name || !newProduct.price || !newProduct.stock) {
        Alert.alert("Error", "Please fill in all required fields");
        return;
      }

      const product: Product = {
        id: Date.now().toString(),
        name: newProduct.name,
        category: newProduct.category,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        lowStockThreshold: parseInt(newProduct.lowStockThreshold) || 10,
        status:
          parseInt(newProduct.stock) === 0
            ? "out_of_stock"
            : parseInt(newProduct.stock) <=
              (parseInt(newProduct.lowStockThreshold) || 10)
            ? "low_stock"
            : "in_stock",
        lastUpdated: new Date().toISOString().split("T")[0],
      };

      setProducts([...products, product]);
      setShowAddModal(false);
      setNewProduct({
        name: "",
        category: "Bandages",
        price: "",
        stock: "",
        lowStockThreshold: "",
      });
    };

    return (
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add Product</Text>
            <TouchableOpacity onPress={handleSave}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Product Name *</Text>
              <TextInput
                style={styles.input}
                value={newProduct.name}
                onChangeText={(text) =>
                  setNewProduct({ ...newProduct, name: text })
                }
                placeholder="Enter product name"
                placeholderTextColor={colors.gray400}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Category</Text>
              <View style={styles.categoryButtons}>
                {categories
                  .filter((cat) => cat !== "All")
                  .map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.categoryButton,
                        newProduct.category === category &&
                          styles.categoryButtonActive,
                      ]}
                      onPress={() => setNewProduct({ ...newProduct, category })}
                    >
                      <Text
                        style={[
                          styles.categoryButtonText,
                          newProduct.category === category &&
                            styles.categoryButtonTextActive,
                        ]}
                      >
                        {category}
                      </Text>
                    </TouchableOpacity>
                  ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Price (₹) *</Text>
              <TextInput
                style={styles.input}
                value={newProduct.price}
                onChangeText={(text) =>
                  setNewProduct({ ...newProduct, price: text })
                }
                placeholder="Enter price"
                keyboardType="numeric"
                placeholderTextColor={colors.gray400}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Initial Stock *</Text>
              <TextInput
                style={styles.input}
                value={newProduct.stock}
                onChangeText={(text) =>
                  setNewProduct({ ...newProduct, stock: text })
                }
                placeholder="Enter stock quantity"
                keyboardType="numeric"
                placeholderTextColor={colors.gray400}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Low Stock Threshold</Text>
              <TextInput
                style={styles.input}
                value={newProduct.lowStockThreshold}
                onChangeText={(text) =>
                  setNewProduct({ ...newProduct, lowStockThreshold: text })
                }
                placeholder="Enter threshold (default: 10)"
                keyboardType="numeric"
                placeholderTextColor={colors.gray400}
              />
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
        <Text style={styles.title}>Inventory Management</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Plus size={20} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Search size={20} color={colors.gray400} />
          <TextInput
            style={styles.searchText}
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray400}
          />
        </View>
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryFilter}
        contentContainerStyle={styles.categoryFilterContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === category && styles.categoryChipTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{products.length}</Text>
          <Text style={styles.statLabel}>Total Products</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.warning }]}>
            {products.filter((p) => p.status === "low_stock").length}
          </Text>
          <Text style={styles.statLabel}>Low Stock</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.error }]}>
            {products.filter((p) => p.status === "out_of_stock").length}
          </Text>
          <Text style={styles.statLabel}>Out of Stock</Text>
        </View>
      </View>

      {/* Products List */}
      <ScrollView
        style={styles.productsList}
        showsVerticalScrollIndicator={false}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filteredProducts.length === 0 && (
          <View style={styles.emptyState}>
            <Package size={48} color={colors.gray400} />
            <Text style={styles.emptyStateText}>No products found</Text>
          </View>
        )}
      </ScrollView>

      <AddProductModal />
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
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.accent,
  },
  addButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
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
  categoryFilter: {
    marginBottom: 16,
  },
  categoryFilterContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryChip: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.gray600,
  },
  categoryChipTextActive: {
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
  productsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  productCard: {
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
  productHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 12,
    color: colors.gray600,
  },
  productActions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.gray100,
    alignItems: "center",
    justifyContent: "center",
  },
  productDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  priceStock: {
    flex: 1,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 4,
  },
  stockInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  stockText: {
    fontSize: 14,
    fontWeight: "500",
  },
  stockActions: {
    flexDirection: "row",
    gap: 8,
  },
  stockButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  stockButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "600",
  },
  lastUpdated: {
    fontSize: 11,
    color: colors.gray500,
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
  cancelText: {
    fontSize: 16,
    color: colors.gray600,
  },
  saveText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: "600",
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.accent,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  categoryButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.gray600,
  },
  categoryButtonTextActive: {
    color: colors.white,
  },
});
