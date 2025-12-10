import { AppButton } from "@/components/common/AppButton";
import { AppCard } from "@/components/common/AppCard";
import { AppTextInput } from "@/components/common/AppTextInput";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { StepIndicator } from "@/features/triage/components/StepIndicator";
import { useTriageContext } from "@/features/triage/context/TriageContext";
import { Gender } from "@/features/triage/types/triage";
import { useRouter } from "expo-router";
import { AlertCircle, Calendar, User } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function BasicInfoScreen() {
  const router = useRouter();
  const { submitBasicInfo, state } = useTriageContext();
  const scrollViewRef = useRef<ScrollView>(null);
  const symptomInputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (state.currentStep === "questions") {
      router.push("/questions");
    }
  }, [state.currentStep, router]);

  const steps = [
    { id: "basic-info", label: "Basic Info", active: true },
    { id: "questions", label: "Questions" },
    { id: "result", label: "Results" },
  ];
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);
  const [mainSymptom, setMainSymptom] = useState("");
  const [errors, setErrors] = useState<{
    age?: string;
    gender?: string;
    mainSymptom?: string;
  }>({});

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!age.trim()) {
      newErrors.age = "Age is required";
    } else {
      const ageNum = parseInt(age, 10);
      if (isNaN(ageNum) || ageNum < 0 || ageNum > 150) {
        newErrors.age = "Please enter a valid age";
      }
    }

    if (!gender) {
      newErrors.gender = "Please select a gender";
    }

    if (!mainSymptom.trim()) {
      newErrors.mainSymptom = "Main symptom is required";
    } else if (mainSymptom.trim().length < 3) {
      newErrors.mainSymptom = "Please provide more details about your symptom";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    Keyboard.dismiss();
    if (validate()) {
      submitBasicInfo({
        age: parseInt(age, 10),
        gender: gender!,
        mainSymptom: mainSymptom.trim(),
      });
    }
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleSymptomFocus = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 250);
  };

  const genderOptions: { label: string; value: Gender }[] = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Other", value: "other" },
    { label: "Prefer not to say", value: "prefer-not-to-say" },
  ];

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View style={styles.header}>
            <Text style={styles.title}>Step 1: Basic Information</Text>
            <Text style={styles.subtitle}>
              Help us understand your situation better
            </Text>
          </View>

          <StepIndicator steps={steps} currentStep={1} />

          <AppCard style={styles.card}>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Calendar size={20} color="#2563EB" />
                <Text style={styles.sectionTitle}>Your Age</Text>
              </View>
              <AppTextInput
                label=""
                placeholder="Enter your age"
                value={age}
                onChangeText={setAge}
                keyboardType="number-pad"
                error={errors.age}
                style={styles.input}
                returnKeyType="next"
                blurOnSubmit={false}
              />
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <User size={20} color="#2563EB" />
                <Text style={styles.sectionTitle}>Gender</Text>
              </View>
              <View style={styles.genderContainer}>
                {genderOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.genderOption,
                      gender === option.value && styles.genderOptionSelected,
                    ]}
                    onPress={() => setGender(option.value)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.genderText,
                        gender === option.value && styles.genderTextSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              {errors.gender && (
                <Text style={styles.errorText}>{errors.gender}</Text>
              )}
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <AlertCircle size={20} color="#2563EB" />
                <Text style={styles.sectionTitle}>Main Symptom</Text>
              </View>
              <AppTextInput
                ref={symptomInputRef}
                label=""
                placeholder="Describe your main symptom (e.g., chest pain, fever, headache)"
                value={mainSymptom}
                onChangeText={setMainSymptom}
                multiline
                numberOfLines={4}
                error={errors.mainSymptom}
                style={styles.input}
                returnKeyType="done"
                blurOnSubmit={true}
                onFocus={handleSymptomFocus}
              />
            </View>

            {state.error && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{state.error}</Text>
              </View>
            )}

            <AppButton
              variant="primary"
              onPress={handleSubmit}
              loading={state.isLoading}
              style={styles.button}
            >
              Continue to Questions
            </AppButton>
          </AppCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
      scrollContent: {
        padding: 16,
        paddingBottom: 100,
      },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1A202C",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#4A5568",
  },
  card: {
    marginTop: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A202C",
  },
  input: {
    marginTop: 0,
  },
  genderContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  genderOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
    minWidth: 100,
    alignItems: "center",
  },
  genderOptionSelected: {
    borderColor: "#2563EB",
    backgroundColor: "#DBEAFE",
  },
  genderText: {
    fontSize: 16,
    color: "#1A202C",
  },
  genderTextSelected: {
    color: "#2563EB",
    fontWeight: "600",
  },
  errorContainer: {
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#DC2626",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 14,
  },
  button: {
    marginTop: 8,
  },
});
