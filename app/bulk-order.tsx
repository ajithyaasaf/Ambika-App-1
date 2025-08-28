import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Upload,
  Download,
  Plus,
  Trash2,
  Save,
  Package,
  ShoppingCart,
} from "lucide-react-native";
import { router } from "expo-router";
import colors from "@/constants/colors";
import { Product } from "@/types/product";

interface BulkOrderItem {
  id: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface InventoryTemplate {
  id: string;
  name: string;
  description: string;
  items: BulkOrderItem[];
  lastUsed: string;
  totalValue: number;
}

const mockTemplates: InventoryTemplate[] = [
  {
    id: "1",
    name: "Monthly Hospital Supply",
    description: "Standard monthly order for City General Hospital",
    items: [],
    lastUsed: "2024-01-15",
    totalValue: 45000,
  },
  {
    id: "2",
    name: "Emergency Kit Restock",
    description: "Emergency medical supplies for trauma center",
    items: [],
    lastUsed: "2024-01-10",
    totalValue: 28000,
  },
];

export default function BulkOrderScreen() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [orderItems, setOrderItems] = useState<BulkOrderItem[]>([]);
  const [templateName, setTemplateName] = useState("");
  const [templateDescription, setTemplateDescription] = useState("");
  const [showTemplateForm, setShowTemplateForm] = useState(false);

  const handleAddItem = () => {
    // This would open a product selector
    Alert.alert("Add Item", "Product selector will be implemented here");
  };

  const handleRemoveItem = (itemId: string) => {
    Alert.alert("Remove Item", "Are you sure you want to remove this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => {
          setOrderItems((prev) => prev.filter((item) => item.id !== itemId));
        },
      },
    ]);
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }

    setOrderItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity: newQuantity,
              totalPrice: newQuantity * item.unitPrice,
            }
          : item
      )
    );
  };

  const handleLoadTemplate = (templateId: string) => {
    const template = mockTemplates.find((t) => t.id === templateId);
    if (template) {
      setOrderItems(template.items);
      setSelectedTemplate(templateId);
      Alert.alert("Template Loaded", `${template.name} has been loaded`);
    }
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      Alert.alert("Error", "Please enter a template name");
      return;
    }

    if (orderItems.length === 0) {
      Alert.alert("Error", "Please add items to save as template");
      return;
    }

    const newTemplate: InventoryTemplate = {
      id: Date.now().toString(),
      name: templateName,
      description: templateDescription,
      items: orderItems,
      lastUsed: new Date().toISOString().split("T")[0],
      totalValue: orderItems.reduce((sum, item) => sum + item.totalPrice, 0),
    };

    // In a real app, this would save to the backend
    Alert.alert("Success", "Template saved successfully!");
    setShowTemplateForm(false);
    setTemplateName("");
    setTemplateDescription("");
  };

  const handlePlaceBulkOrder = () => {
    if (orderItems.length === 0) {
      Alert.alert("Error", "Please add items to your bulk order");
      return;
    }

    const totalValue = orderItems.reduce(
      (sum, item) => sum + item.totalPrice,
      0
    );

    Alert.alert(
      "Confirm Bulk Order",
      `Total Order Value: ₹${totalValue.toLocaleString()}\n\nProceed to checkout?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Proceed", onPress: () => router.push("/checkout") },
      ]
    );
  };

  const getTotalOrderValue = () => {
    return orderItems.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const renderOrderItem = ({ item }: { item: BulkOrderItem }) => (
    <View style={styles.orderItem}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.product.name}</Text>
        <Text style={styles.itemCategory}>{item.product.category}</Text>
        <Text style={styles.itemPrice}>₹{item.unitPrice} per unit</Text>
      </View>

      <View style={styles.itemActions}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}
          >
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>{item.quantity}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.itemTotal}>₹{item.totalPrice}</Text>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveItem(item.id)}
        >
          <Trash2 size={16} color={colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTemplate = ({ item }: { item: InventoryTemplate }) => (
    <TouchableOpacity
      style={[
        styles.templateCard,
        selectedTemplate === item.id && styles.selectedTemplate,
      ]}
      onPress={() => handleLoadTemplate(item.id)}
    >
      <View style={styles.templateHeader}>
        <Package size={20} color={colors.primary} />
        <Text style={styles.templateName}>{item.name}</Text>
      </View>

      <Text style={styles.templateDescription}>{item.description}</Text>

      <View style={styles.templateFooter}>
        <Text style={styles.templateValue}>
          ₹{item.totalValue.toLocaleString()}
        </Text>
        <Text style={styles.templateLastUsed}>Last used: {item.lastUsed}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.accent} />
        </TouchableOpacity>
        <Text style={styles.title}>Bulk Order</Text>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => setShowTemplateForm(true)}
        >
          <Save size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Templates Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saved Templates</Text>
          <FlatList
            data={mockTemplates}
            renderItem={renderTemplate}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.templatesList}
          />
        </View>

        {/* Order Items */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Order Items</Text>
            <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
              <Plus size={20} color={colors.white} />
              <Text style={styles.addButtonText}>Add Item</Text>
            </TouchableOpacity>
          </View>

          {orderItems.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Package size={64} color={colors.gray300} />
              <Text style={styles.emptyTitle}>No items in bulk order</Text>
              <Text style={styles.emptySubtitle}>
                Start adding products to create your bulk order
              </Text>
            </View>
          ) : (
            <FlatList
              data={orderItems}
              renderItem={renderOrderItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          )}
        </View>

        {/* Order Summary */}
        {orderItems.length > 0 && (
          <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Items</Text>
              <Text style={styles.summaryValue}>{orderItems.length}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Quantity</Text>
              <Text style={styles.summaryValue}>
                {orderItems.reduce((sum, item) => sum + item.quantity, 0)}
              </Text>
            </View>

            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Value</Text>
              <Text style={styles.totalValue}>
                ₹{getTotalOrderValue().toLocaleString()}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.placeOrderButton}
              onPress={handlePlaceBulkOrder}
            >
              <ShoppingCart size={20} color={colors.white} />
              <Text style={styles.placeOrderText}>Place Bulk Order</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Template Form Modal */}
      {showTemplateForm && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Save as Template</Text>

            <TextInput
              style={styles.input}
              placeholder="Template Name"
              value={templateName}
              onChangeText={setTemplateName}
              placeholderTextColor={colors.gray400}
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Description (optional)"
              value={templateDescription}
              onChangeText={setTemplateDescription}
              placeholderTextColor={colors.gray400}
              multiline
              numberOfLines={3}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowTemplateForm(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveTemplateButton}
                onPress={handleSaveTemplate}
              >
                <Text style={styles.saveTemplateText}>Save Template</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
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
    flex: 1,
  },
  saveButton: {
    padding: 8,
  },
  section: {
    backgroundColor: colors.white,
    marginTop: 8,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.accent,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
  templatesList: {
    paddingTop: 16,
  },
  templateCard: {
    backgroundColor: colors.gray50,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 200,
    borderWidth: 2,
    borderColor: colors.gray100,
  },
  selectedTemplate: {
    borderColor: colors.primary,
    backgroundColor: colors.highlight,
  },
  templateHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  templateName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    flex: 1,
  },
  templateDescription: {
    fontSize: 14,
    color: colors.gray600,
    marginBottom: 12,
    lineHeight: 20,
  },
  templateFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  templateValue: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
  },
  templateLastUsed: {
    fontSize: 12,
    color: colors.gray500,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.accent,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.gray600,
    textAlign: "center",
  },
  orderItem: {
    backgroundColor: colors.gray50,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  itemInfo: {
    marginBottom: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 12,
    color: colors.gray500,
    marginBottom: 4,
    textTransform: "capitalize",
  },
  itemPrice: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
  },
  itemActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.primary,
  },
  quantity: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
    minWidth: 24,
    textAlign: "center",
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.accent,
  },
  removeButton: {
    padding: 8,
  },
  summaryContainer: {
    backgroundColor: colors.white,
    marginTop: 8,
    padding: 20,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: colors.gray600,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
    paddingTop: 12,
    marginBottom: 20,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.accent,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.primary,
  },
  placeOrderButton: {
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  placeOrderText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    width: "90%",
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.accent,
    marginBottom: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  cancelButtonText: {
    color: colors.gray600,
    fontSize: 16,
    fontWeight: "600",
  },
  saveTemplateButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  saveTemplateText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
