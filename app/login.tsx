import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Phone, ArrowRight } from "lucide-react-native";
import { router } from "expo-router";
import colors from "@/constants/colors";
import { useUserStore } from "@/store/user-store";

export default function LoginScreen() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [loading, setLoading] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const setUser = useUserStore((state) => state.setUser);

  const handleSendOTP = async () => {
    if (phoneNumber.length < 10) {
      Alert.alert("Error", "Please enter a valid phone number");
      return;
    }

    setLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      Alert.alert("OTP Sent", `Verification code sent to ${phoneNumber}`);
    }, 1500);
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      Alert.alert("Error", "Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setLoading(false);

      if (isAdminLogin) {
        // Admin user
        setUser({
          id: "admin1",
          name: "Admin User",
          phone: phoneNumber,
          email: "admin@ambikasurgicals.com",
          role: "hospital_admin",
          organization: "Ambika Surgicals",
        });
        router.replace("/(admin-tabs)/dashboard");
      } else {
        // Regular user
        setUser({
          id: "1",
          name: "Dr. Selvaa Kumar",
          phone: phoneNumber,
          email: "selvaa@hospital.com",
          role: "doctor",
          organization: "City General Hospital",
        });
        router.replace("/(tabs)");
      }
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to</Text>
          <Text style={styles.brandName}>Ambika Surgicals</Text>
          <Text style={styles.subtitle}>
            Your trusted partner for medical supplies
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {step === "phone" ? (
            <>
              <Text style={styles.formTitle}>Enter your phone number</Text>
              <Text style={styles.formSubtitle}>
                We&apos;ll send you a verification code
              </Text>

              <View style={styles.inputContainer}>
                <View style={styles.phoneInput}>
                  <Phone size={20} color={colors.gray400} />
                  <Text style={styles.countryCode}>+91</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter phone number"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    keyboardType="phone-pad"
                    maxLength={10}
                    placeholderTextColor={colors.gray400}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleSendOTP}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? "Sending OTP..." : "Send OTP"}
                </Text>
                <ArrowRight size={20} color={colors.white} />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.formTitle}>Enter verification code</Text>
              <Text style={styles.formSubtitle}>
                Code sent to +91 {phoneNumber}
              </Text>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.otpInput}
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="number-pad"
                  maxLength={6}
                  placeholderTextColor={colors.gray400}
                  textAlign="center"
                />
              </View>

              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleVerifyOTP}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? "Verifying..." : "Verify & Continue"}
                </Text>
                <ArrowRight size={20} color={colors.white} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resendButton}
                onPress={() => setStep("phone")}
              >
                <Text style={styles.resendText}>Change phone number</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Admin Toggle */}
        <TouchableOpacity
          style={styles.adminToggle}
          onPress={() => setIsAdminLogin(!isAdminLogin)}
        >
          <Text style={styles.adminToggleText}>
            {isAdminLogin ? "👤 Switch to User Login" : "🔐 Admin Login"}
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
          {isAdminLogin && (
            <Text style={styles.adminHint}>
              Admin Demo: Use any phone number and OTP: 123456
            </Text>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    color: colors.gray600,
    marginBottom: 8,
  },
  brandName: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray600,
    textAlign: "center",
    lineHeight: 22,
  },
  form: {
    flex: 1,
    justifyContent: "center",
  },
  formTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.accent,
    marginBottom: 8,
    textAlign: "center",
  },
  formSubtitle: {
    fontSize: 16,
    color: colors.gray600,
    textAlign: "center",
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 24,
  },
  phoneInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  countryCode: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.accent,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.accent,
  },
  otpInput: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 20,
    fontSize: 24,
    fontWeight: "600",
    color: colors.accent,
    letterSpacing: 8,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    marginBottom: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  resendButton: {
    alignItems: "center",
    paddingVertical: 12,
  },
  resendText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    paddingBottom: 32,
  },
  footerText: {
    fontSize: 12,
    color: colors.gray500,
    textAlign: "center",
    lineHeight: 18,
  },
  adminToggle: {
    alignItems: "center",
    paddingVertical: 16,
    marginBottom: 16,
  },
  adminToggleText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  adminHint: {
    fontSize: 11,
    color: colors.warning,
    textAlign: "center",
    marginTop: 8,
    fontWeight: "500",
  },
});
