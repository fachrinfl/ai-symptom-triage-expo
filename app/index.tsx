import { AppButton } from "@/components/common/AppButton";
import { AppCard } from "@/components/common/AppCard";
import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { useTriageContext } from "@/features/triage/context/TriageContext";
import { useRouter } from "expo-router";
import { PlayCircle } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function WelcomeScreen() {
  const router = useRouter();
  const { startTriage } = useTriageContext();

  const handleStart = () => {
    startTriage();
    router.push("/basic-info");
  };

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <View style={styles.iconContainer}>
            <PlayCircle size={64} color="#2563EB" />
          </View>
          <Text style={styles.title}>AI Symptom Triage</Text>
          <Text style={styles.description}>
            Get a quick, personalized assessment of your symptoms. Our
            step-by-step process will guide you through a few simple questions
            to help understand your health situation.
          </Text>
        </View>

        <View style={styles.stepsPreview}>
          <Text style={styles.stepsTitle}>Simple 3-Step Process</Text>
          <View style={styles.stepPreview}>
            <View style={styles.stepPreviewNumber}>
              <Text style={styles.stepPreviewNumberText}>1</Text>
            </View>
            <Text style={styles.stepPreviewText}>Basic Information</Text>
          </View>
          <View style={styles.stepPreview}>
            <View style={styles.stepPreviewNumber}>
              <Text style={styles.stepPreviewNumberText}>2</Text>
            </View>
            <Text style={styles.stepPreviewText}>Answer Questions</Text>
          </View>
          <View style={styles.stepPreview}>
            <View style={styles.stepPreviewNumber}>
              <Text style={styles.stepPreviewNumberText}>3</Text>
            </View>
            <Text style={styles.stepPreviewText}>Get Results</Text>
          </View>
        </View>

        <AppCard className="mb-lg" style={styles.card}>
          <Text style={styles.cardTitle}>How it works:</Text>
          <View style={styles.listContainer}>
            <Text style={styles.listItem}>
              • Answer a few basic questions about yourself
            </Text>
            <Text style={styles.listItem}>
              • Respond to adaptive AI-generated questions
            </Text>
            <Text style={styles.listItem}>
              • Receive a risk assessment with explanations
            </Text>
          </View>
        </AppCard>

        <View style={styles.noteContainer}>
          <Text style={styles.noteText}>
            <Text style={styles.noteBold}>Note:</Text> This assessment is not a
            medical diagnosis. Always consult a healthcare professional for
            medical advice.
          </Text>
        </View>

        <AppButton
          variant="primary"
          onPress={handleStart}
          className="w-full"
          style={styles.button}
        >
          Start Assessment
        </AppButton>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 16,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  iconContainer: {
    backgroundColor: "#DBEAFE",
    borderRadius: 9999,
    padding: 24,
    marginBottom: 16,
  },
  title: {
    color: "#1A202C",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    color: "#4A5568",
    fontSize: 16,
    textAlign: "center",
    paddingHorizontal: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    color: "#1A202C",
    fontWeight: "600",
    fontSize: 18,
    marginBottom: 8,
  },
  listContainer: {
    marginBottom: 8,
  },
  listItem: {
    color: "#4A5568",
    fontSize: 14,
    marginBottom: 4,
  },
  noteContainer: {
    backgroundColor: "#DBEAFE",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  noteText: {
    color: "#4A5568",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  noteBold: {
    fontWeight: "600",
  },
  button: {
    width: "100%",
  },
  stepsPreview: {
    marginBottom: 24,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A202C",
    marginBottom: 16,
    textAlign: "center",
  },
  stepPreview: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  stepPreviewNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  stepPreviewNumberText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  stepPreviewText: {
    fontSize: 16,
    color: "#4A5568",
    flex: 1,
  },
});
