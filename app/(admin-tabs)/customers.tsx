import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search,
  Users,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ShoppingBag,
  Star,
  Filter,
  Eye,
} from 'lucide-react-native';
import colors from '@/constants/colors';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  role: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  joinDate: string;
  status: 'active' | 'inactive';
  rating: number;
  address: {
    city: string;
    state: string;
  };
}

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Dr. Selvaa Kumar',
    email: 'selvaa@hospital.com',
    phone: '+91 98765 43210',
    organization: 'City General Hospital',
    role: 'doctor',
    totalOrders: 15,
    totalSpent: 45680,
    lastOrderDate: '2024-01-20',
    joinDate: '2023-06-15',
    status: 'active',
    rating: 4.8,
    address: {
      city: 'Chennai',
      state: 'Tamil Nadu',
    },
  },
  {
    id: '2',
    name: 'Apollo Clinic Admin',
    email: 'supplies@apollo.com',
    phone: '+91 98765 43211',
    organization: 'Apollo Clinic',
    role: 'hospital_admin',
    totalOrders: 28,
    totalSpent: 125000,
    lastOrderDate: '2024-01-19',
    joinDate: '2023-03-10',
    status: 'active',
    rating: 4.9,
    address: {
      city: 'Mumbai',
      state: 'Maharashtra',
    },
  },
  {
    id: '3',
    name: 'Dr. Priya Sharma',
    email: 'priya@maxhealth.com',
    phone: '+91 98765 43212',
    organization: 'Max Healthcare',
    role: 'doctor',
    totalOrders: 8,
    totalSpent: 22500,
    lastOrderDate: '2024-01-15',
    joinDate: '2023-11-20',
    status: 'active',
    rating: 4.6,
    address: {
      city: 'Delhi',
      state: 'Delhi',
    },
  },
  {
    id: '4',
    name: 'Fortis Hospital',
    email: 'procurement@fortis.com',
    phone: '+91 98765 43213',
    organization: 'Fortis Hospital',
    role: 'hospital_admin',
    totalOrders: 3,
    totalSpent: 8900,
    lastOrderDate: '2023-12-10',
    joinDate: '2023-12-01',
    status: 'inactive',
    rating: 4.2,
    address: {
      city: 'Bangalore',
      state: 'Karnataka',
    },
  },
];

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);

  const statusOptions = ['All', 'active', 'inactive'];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.organization?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || customer.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    return status === 'active' ? colors.success : colors.gray400;
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'doctor':
        return colors.primary;
      case 'hospital_admin':
        return colors.warning;
      default:
        return colors.gray600;
    }
  };

  const CustomerCard: React.FC<{ customer: Customer }> = ({ customer }) => (
    <View style={styles.customerCard}>
      <View style={styles.customerHeader}>
        <View style={styles.customerInfo}>
          <Text style={styles.customerName}>{customer.name}</Text>
          <Text style={styles.customerOrganization}>{customer.organization}</Text>
          <View style={styles.customerMeta}>
            <View style={[styles.roleTag, { backgroundColor: getRoleColor(customer.role) + '20' }]}>
              <Text style={[styles.roleText, { color: getRoleColor(customer.role) }]}>
                {customer.role.replace('_', ' ').toUpperCase()}
              </Text>
            </View>
            <View style={styles.statusIndicator}>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor(customer.status) }]} />
              <Text style={[styles.statusText, { color: getStatusColor(customer.status) }]}>
                {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.viewButton}
          onPress={() => {
            setSelectedCustomer(customer);
            setShowCustomerModal(true);
          }}
        >
          <Eye size={16} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.customerStats}>
        <View style={styles.statItem}>
          <ShoppingBag size={16} color={colors.primary} />
          <Text style={styles.statValue}>{customer.totalOrders}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>₹{(customer.totalSpent / 1000).toFixed(0)}K</Text>
          <Text style={styles.statLabel}>Spent</Text>
        </View>
        <View style={styles.statItem}>
          <Star size={16} color={colors.warning} />
          <Text style={styles.statValue}>{customer.rating}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      <View style={styles.customerContact}>
        <View style={styles.contactItem}>
          <Phone size={14} color={colors.gray600} />
          <Text style={styles.contactText}>{customer.phone}</Text>
        </View>
        <View style={styles.contactItem}>
          <MapPin size={14} color={colors.gray600} />
          <Text style={styles.contactText}>{customer.address.city}, {customer.address.state}</Text>
        </View>
      </View>
    </View>
  );

  const CustomerDetailsModal: React.FC = () => {
    if (!selectedCustomer) return null;

    return (
      <Modal visible={showCustomerModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowCustomerModal(false)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Customer Details</Text>
            <View style={{ width: 50 }} />
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Customer Info */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Customer Information</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Name:</Text>
                <Text style={styles.infoValue}>{selectedCustomer.name}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email:</Text>
                <Text style={styles.infoValue}>{selectedCustomer.email}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Phone:</Text>
                <View style={styles.contactRow}>
                  <Text style={styles.infoValue}>{selectedCustomer.phone}</Text>
                  <TouchableOpacity style={styles.contactButton}>
                    <Phone size={16} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Organization:</Text>
                <Text style={styles.infoValue}>{selectedCustomer.organization || 'N/A'}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Role:</Text>
                <Text style={styles.infoValue}>
                  {selectedCustomer.role.replace('_', ' ').toUpperCase()}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Status:</Text>
                <View style={styles.statusBadge}>
                  <View style={[styles.statusDot, { backgroundColor: getStatusColor(selectedCustomer.status) }]} />
                  <Text style={[styles.statusBadgeText, { color: getStatusColor(selectedCustomer.status) }]}>
                    {selectedCustomer.status.charAt(0).toUpperCase() + selectedCustomer.status.slice(1)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Address */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Address</Text>
              <View style={styles.addressContainer}>
                <MapPin size={16} color={colors.gray600} />
                <Text style={styles.addressText}>
                  {selectedCustomer.address.city}, {selectedCustomer.address.state}
                </Text>
              </View>
            </View>

            {/* Order Statistics */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Order Statistics</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <ShoppingBag size={24} color={colors.primary} />
                  <Text style={styles.statCardValue}>{selectedCustomer.totalOrders}</Text>
                  <Text style={styles.statCardLabel}>Total Orders</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statCardValue}>₹{selectedCustomer.totalSpent.toLocaleString()}</Text>
                  <Text style={styles.statCardLabel}>Total Spent</Text>
                </View>
                <View style={styles.statCard}>
                  <Star size={24} color={colors.warning} />
                  <Text style={styles.statCardValue}>{selectedCustomer.rating}</Text>
                  <Text style={styles.statCardLabel}>Rating</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statCardValue}>
                    ₹{Math.round(selectedCustomer.totalSpent / selectedCustomer.totalOrders).toLocaleString()}
                  </Text>
                  <Text style={styles.statCardLabel}>Avg Order Value</Text>
                </View>
              </View>
            </View>

            {/* Timeline */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Timeline</Text>
              <View style={styles.timelineItem}>
                <Calendar size={16} color={colors.gray600} />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTitle}>Joined</Text>
                  <Text style={styles.timelineDate}>
                    {new Date(selectedCustomer.joinDate).toLocaleDateString('en-IN')}
                  </Text>
                </View>
              </View>
              <View style={styles.timelineItem}>
                <ShoppingBag size={16} color={colors.gray600} />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTitle}>Last Order</Text>
                  <Text style={styles.timelineDate}>
                    {new Date(selectedCustomer.lastOrderDate).toLocaleDateString('en-IN')}
                  </Text>
                </View>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Actions</Text>
              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.actionButton}>
                  <Phone size={16} color={colors.white} />
                  <Text style={styles.actionButtonText}>Call Customer</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.success }]}>
                  <Mail size={16} color={colors.white} />
                  <Text style={styles.actionButtonText}>Send Email</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.warning }]}>
                  <ShoppingBag size={16} color={colors.white} />
                  <Text style={styles.actionButtonText}>View Orders</Text>
                </TouchableOpacity>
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
        <Text style={styles.title}>Customer Management</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <Search size={20} color={colors.gray400} />
          <TextInput
            style={styles.searchText}
            placeholder="Search customers..."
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
              selectedStatus === status && styles.statusChipActive
            ]}
            onPress={() => setSelectedStatus(status)}
          >
            <Text style={[
              styles.statusChipText,
              selectedStatus === status && styles.statusChipTextActive
            ]}>
              {status === 'All' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{customers.length}</Text>
          <Text style={styles.statLabel}>Total Customers</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.success }]}>
            {customers.filter(c => c.status === 'active').length}
          </Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: colors.primary }]}>
            {Math.round(customers.reduce((sum, c) => sum + c.totalSpent, 0) / 1000)}K
          </Text>
          <Text style={styles.statLabel}>Total Revenue</Text>
        </View>
      </View>

      {/* Customers List */}
      <ScrollView style={styles.customersList} showsVerticalScrollIndicator={false}>
        {filteredCustomers.map((customer) => (
          <CustomerCard key={customer.id} customer={customer} />
        ))}
        {filteredCustomers.length === 0 && (
          <View style={styles.emptyState}>
            <Users size={48} color={colors.gray400} />
            <Text style={styles.emptyStateText}>No customers found</Text>
          </View>
        )}
      </ScrollView>

      <CustomerDetailsModal />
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
    fontWeight: '700',
    color: colors.accent,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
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
    fontWeight: '500',
    color: colors.gray600,
  },
  statusChipTextActive: {
    color: colors.white,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 16,
  },
  statItem: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray600,
    textAlign: 'center',
  },
  customersList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  customerCard: {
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
  customerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 4,
  },
  customerOrganization: {
    fontSize: 14,
    color: colors.gray600,
    marginBottom: 8,
  },
  customerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  roleTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleText: {
    fontSize: 10,
    fontWeight: '600',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  viewButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.gray100,
    marginBottom: 12,
  },
  customerContact: {
    gap: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactText: {
    fontSize: 12,
    color: colors.gray600,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
  },
  closeText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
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
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    fontWeight: '500',
    flex: 2,
    textAlign: 'right',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 2,
    justifyContent: 'flex-end',
  },
  contactButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 2,
    justifyContent: 'flex-end',
  },
  statusBadgeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addressText: {
    fontSize: 14,
    color: colors.accent,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: colors.gray50,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    width: '48%',
  },
  statCardValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
    marginTop: 4,
  },
  statCardLabel: {
    fontSize: 12,
    color: colors.gray600,
    marginTop: 2,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent,
  },
  timelineDate: {
    fontSize: 12,
    color: colors.gray600,
    marginTop: 2,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});